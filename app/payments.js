// Pagamenti veloci in app (blocco F, release 1.3.0): Stripe
// Connect. Commissione Mani nel Mondo fissata da Ivan: 6%
// sull'importo totale pagato (prodotto + spedizione), mostrata in
// chiaro al venditore nel riepilogo. I dati carta non passano mai
// dai nostri server: il pagamento avviene nel foglio sicuro
// Stripe; l'app considera pagato un ordine SOLO dopo che il
// server ha riletto da Stripe lo stato «succeeded» del
// PaymentIntent (mai fidarsi del solo client; il webhook firmato
// lato server è la fonte di riconciliazione).
//
// Gate: finché l'account Stripe di Mani nel Mondo non è attivo
// (chiave sul server), i pulsanti di pagamento mostrano «Pagamenti
// in attivazione» e non si addebita nulla — stesso schema del
// gate fal.ai. Il venditore deve prima collegare il suo account
// Stripe (onboarding Connect) dal profilo Shop: senza onboarding
// può fare vetrina e aste, ma il pagamento in app resta
// disattivato con la spiegazione in una riga.

import { ORDER_STATUSES } from './store.js';

export const PLATFORM_FEE_PERCENT = 6;
export const ORDER_PAYMENT_WINDOW_MS = 15 * 60 * 1000;

export function stripeFeeCents(totalCents) {
  const total = Number(totalCents);
  if (!Number.isInteger(total) || total <= 0) return 0;
  return Math.round(total * PLATFORM_FEE_PERCENT / 100);
}

export function sellerNetCents(totalCents) {
  const total = Number(totalCents) || 0;
  return total - stripeFeeCents(total);
}

export function orderTotalCents(order) {
  return (Number(order?.priceCents) || 0) + (Number(order?.shippingCents) || 0);
}

export function orderIsExpired(order, nowMs = Date.now()) {
  if (!order || order.status !== 'in-attesa') return false;
  const end = Date.parse(order.expiresAt || '');
  return Number.isFinite(end) && nowMs >= end;
}

export function canSellerAcceptPayments(profile) {
  return !!(profile && profile.sellerActive === true && profile.stripeOnboarded === true && String(profile.stripeAccountId || '').trim());
}

export function orderSummaryText(order) {
  const total = orderTotalCents(order);
  const fmt = cents => `${((Number(cents) || 0) / 100).toFixed(2).replace('.', ',')} €`;
  return `🧾 Mani nel Mondo Shop — ordine ${order.status === 'pagato' ? 'pagato' : order.status}.\nProdotto: ${order.productName}\nPrezzo: ${fmt(order.priceCents)}\nSpedizione: ${fmt(order.shippingCents)}\nTotale pagato: ${fmt(total)}\nCommissione Mani nel Mondo (6%): ${fmt(order.feeCents)}\nNetto venditore: ${fmt(order.netCents)}\nPagamento e consegna si seguono qui in chat.`;
}

export function createPaymentsService(store, { chatService = null } = {}) {
  if (!store) throw new Error('createPaymentsService richiede un archivio dati.');

  async function buildOrder({ buyer, sellerProfile, productName, productId = '', auctionId = '', priceCents, shippingCents, nowMs }) {
    if (!buyer || !buyer.id) return { ok: false, errors: ['Devi essere registrato per comprare.'] };
    if (!sellerProfile || String(sellerProfile.id) === String(buyer.id)) return { ok: false, errors: ['Non puoi comprare da te stesso.'] };
    if (!canSellerAcceptPayments(sellerProfile)) {
      return { ok: false, errors: ['Pagamenti in app non attivi per questo venditore: deve prima collegare il suo account Stripe dal profilo Mani nel Mondo Shop. La vendita si può comunque concordare in chat.'] };
    }
    const total = (Number(priceCents) || 0) + (Number(shippingCents) || 0);
    const record = {
      buyerId: buyer.id,
      buyerName: buyer.name || '',
      sellerId: sellerProfile.id,
      sellerName: sellerProfile.name || '',
      sellerStripeAccountId: sellerProfile.stripeAccountId,
      productId: productId || '',
      auctionId: auctionId || '',
      productName: String(productName || 'Prodotto'),
      priceCents,
      shippingCents,
      feeCents: stripeFeeCents(total),
      netCents: sellerNetCents(total),
      status: 'in-attesa',
      paymentIntentId: null,
      secondChance: false,
      createdAt: new Date(nowMs).toISOString(),
      expiresAt: new Date(nowMs + ORDER_PAYMENT_WINDOW_MS).toISOString(),
      summarySentAt: null
    };
    return record;
  }

  return {
    async createOrderFromAuction(auction, buyer, sellerProfile, nowMs = Date.now()) {
      if (!auction || auction.status !== 'chiusa' || auction.outcome !== 'venduta') return { ok: false, errors: ['L’asta non è conclusa con una vendita.'] };
      if (String(auction.winnerId) !== String(buyer?.id)) return { ok: false, errors: ['Solo il vincitore dell’asta può pagare questo ordine.'] };
      const existing = (await store.list('orders')).find(o => o.auctionId === auction.id && o.status !== 'scaduto');
      if (existing) return { ok: true, errors: [], item: existing, existing: true };
      const record = await buildOrder({
        buyer, sellerProfile,
        productName: auction.productName, productId: auction.productId, auctionId: auction.id,
        priceCents: auction.highestBidCents, shippingCents: auction.shippingCents, nowMs
      });
      if (record.errors) return record;
      return store.insert('orders', record);
    },

    async createOrderFromProduct(product, buyer, sellerProfile, nowMs = Date.now()) {
      if (!product) return { ok: false, errors: ['Prodotto non trovato.'] };
      const record = await buildOrder({
        buyer, sellerProfile,
        productName: product.name, productId: product.id, auctionId: '',
        priceCents: product.priceCents, shippingCents: product.shippingCents, nowMs
      });
      if (record.errors) return record;
      return store.insert('orders', record);
    },

    async getOrder(orderId) { return store.getById('orders', orderId); },

    async listOrdersFor(userId) {
      const items = await store.list('orders');
      return items.filter(o => String(o.buyerId) === String(userId) || String(o.sellerId) === String(userId));
    },

    async attachPaymentIntent(orderId, paymentIntentId) {
      const order = await store.getById('orders', orderId);
      if (!order) return { ok: false, errors: ['Ordine non trovato.'] };
      if (order.status !== 'in-attesa') return { ok: false, errors: ['Ordine non più in attesa di pagamento.'] };
      return store.update('orders', orderId, { paymentIntentId: String(paymentIntentId || '') });
    },

    // Pagato SOLO con conferma riletta dal server (l'app passa
    // l'esito della verifica /payments/intent). Doppio pagamento
    // sullo stesso ordine: rifiutato.
    async markPaid(orderId, paymentIntentId, serverConfirmedStatus) {
      const order = await store.getById('orders', orderId);
      if (!order) return { ok: false, errors: ['Ordine non trovato.'] };
      if (order.status === 'pagato') return { ok: false, errors: ['Ordine già pagato: un secondo pagamento non è possibile.'] };
      if (order.status !== 'in-attesa') return { ok: false, errors: ['Ordine non pagabile in questo stato.'] };
      if (serverConfirmedStatus !== 'succeeded') return { ok: false, errors: ['Pagamento non confermato dal server: non segno l’ordine come pagato.'] };
      if (!paymentIntentId || String(order.paymentIntentId || '') !== String(paymentIntentId)) return { ok: false, errors: ['Pagamento non collegato a questo ordine.'] };
      return store.update('orders', orderId, { status: 'pagato' });
    },

    async expireOrderIfNeeded(orderId, nowMs = Date.now()) {
      const order = await store.getById('orders', orderId);
      if (!order || !orderIsExpired(order, nowMs)) return { ok: true, errors: [], item: order, expiredNow: false };
      const updated = await store.update('orders', orderId, { status: 'scaduto' });
      return { ok: true, errors: [], item: updated.item, expiredNow: true };
    },

    // Second Chance: il vincitore non ha pagato in 15 minuti →
    // il venditore offre l'acquisto al secondo miglior offerente
    // (offerta più alta tra gli altri, offerenti distinti).
    async offerSecondChance(auction, seller, nowMs = Date.now()) {
      if (!auction || String(auction.sellerId) !== String(seller?.id)) return { ok: false, errors: ['Solo il venditore può offrire la Second Chance.'] };
      let bids = [];
      try { bids = await store.list(`liveAuctions/${auction.id}/bids`); } catch { bids = []; }
      const winnerOrder = (await store.list('orders')).find(o => o.auctionId === auction.id && !o.secondChance);
      if (!winnerOrder || winnerOrder.status !== 'scaduto') return { ok: false, errors: ['La Second Chance parte solo quando l’ordine del vincitore è scaduto senza pagamento.'] };
      const already = (await store.list('orders')).find(o => o.auctionId === auction.id && o.secondChance);
      if (already) return { ok: true, errors: [], item: already, existing: true };
      const others = bids
        .filter(b => String(b.bidderId) !== String(auction.winnerId))
        .sort((x, y) => y.amountCents - x.amountCents);
      if (!others.length) return { ok: false, errors: ['Nessun altro offerente per la Second Chance.'] };
      const second = others[0];
      const record = {
        buyerId: second.bidderId,
        buyerName: second.bidderName || '',
        sellerId: auction.sellerId,
        sellerName: auction.sellerName || '',
        sellerStripeAccountId: seller.stripeAccountId || '',
        productId: auction.productId,
        auctionId: auction.id,
        productName: auction.productName,
        priceCents: second.amountCents,
        shippingCents: auction.shippingCents,
        feeCents: stripeFeeCents(second.amountCents + auction.shippingCents),
        netCents: sellerNetCents(second.amountCents + auction.shippingCents),
        status: 'in-attesa',
        paymentIntentId: null,
        secondChance: true,
        createdAt: new Date(nowMs).toISOString(),
        expiresAt: new Date(nowMs + ORDER_PAYMENT_WINDOW_MS).toISOString(),
        summarySentAt: null
      };
      if (!canSellerAcceptPayments({ ...seller, sellerActive: true })) return { ok: false, errors: ['Pagamenti in app non attivi per questo venditore (onboarding Stripe incompleto).'] };
      return store.insert('orders', record);
    },

    async markShipped(orderId, seller) {
      const order = await store.getById('orders', orderId);
      if (!order) return { ok: false, errors: ['Ordine non trovato.'] };
      if (String(order.sellerId) !== String(seller?.id)) return { ok: false, errors: ['Solo il venditore può segnare l’ordine come spedito.'] };
      if (order.status !== 'pagato') return { ok: false, errors: ['Puoi spedire solo un ordine pagato.'] };
      return store.update('orders', orderId, { status: 'spedito' });
    },

    async sendOrderSummaryIfNeeded(orderId, me) {
      if (!chatService || !me) return { ok: false, errors: ['Chat non disponibile.'] };
      const order = await store.getById('orders', orderId);
      if (!order || order.status !== 'pagato' || order.summarySentAt) return { ok: true, errors: [], sent: false };
      const isBuyer = String(me.id) === String(order.buyerId);
      const isSeller = String(me.id) === String(order.sellerId);
      if (!isBuyer && !isSeller) return { ok: true, errors: [], sent: false };
      const other = isBuyer ? { id: order.sellerId, name: order.sellerName } : { id: order.buyerId, name: order.buyerName };
      const opened = await chatService.openConversation({ id: me.id, name: me.name || '' }, other);
      if (!opened.ok) return opened;
      const sent = await chatService.sendMessage(opened.item.id, { id: me.id, name: me.name || '' }, orderSummaryText(order));
      if (!sent.ok) return sent;
      try { await store.update('orders', orderId, { summarySentAt: new Date().toISOString() }); } catch { /* flag di cortesia */ }
      return { ok: true, errors: [], sent: true };
    }
  };
}
