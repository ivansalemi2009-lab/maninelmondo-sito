// Mani nel Mondo Shop (blocco E, release 1.3.0): dirette di
// vendita dei commercianti con partita IVA. Tre parti:
// 1) profilo commerciante (ragione sociale + partita IVA con
//    controllo di formato italiano, piano «lancio_gratuito»);
// 2) prodotti con prezzo e SPEDIZIONE a prezzo fisso (0 = gratuita),
//    vetrina in diretta e contatto in chat col venditore — nessun
//    pagamento dentro l'app: si concorda col venditore in chat;
// 3) ASTE in diretta: base, rilancio minimo, durata 60/120/300 s,
//    tipo fissa o prolungata (rilancio negli ultimi 10 s → il
//    timer riparte da 10 s), prezzo di riserva opzionale e NASCOSTO
//    (mai mostrato agli spettatori): sotto la riserva l'asta si
//    chiude senza vendita. A vendita conclusa, venditore e
//    vincitore vengono collegati in chat privata con un messaggio
//    automatico di riepilogo (prodotto, prezzo, spedizione,
//    totale) — pagamento e consegna si chiudono fuori dall'app.

import { SHOP_LIMITS, AUCTION_DURATIONS_SEC, AUCTION_MODES, validateLiveProduct, validateLiveAuction, validateAuctionBid } from './store.js';

export const SELLER_PLANS = ['lancio_gratuito'];
export const AUCTION_ANTI_SNIPE_MS = 10000;

// Partita IVA italiana: 11 cifre, l'ultima è la cifra di controllo
// (algoritmo ufficiale: posizioni dispari sommate, pari raddoppiate
// con sottrazione di 9 se > 9; controllo = (10 - tot % 10) % 10).
export function isValidItalianVat(value) {
  const vat = String(value ?? '').replace(/\s+/g, '');
  if (!/^\d{11}$/.test(vat)) return false;
  let total = 0;
  for (let i = 0; i < 10; i++) {
    const digit = Number(vat[i]);
    if (i % 2 === 0) total += digit;
    else {
      const doubled = digit * 2;
      total += doubled > 9 ? doubled - 9 : doubled;
    }
  }
  const check = (10 - (total % 10)) % 10;
  return check === Number(vat[10]);
}

export function isSellerProfile(profile) {
  return !!(profile && profile.sellerActive === true && String(profile.sellerVat || '').trim());
}

export function shopTotalCents(priceCents, shippingCents) {
  return (Number(priceCents) || 0) + (Number(shippingCents) || 0);
}

export function formatEuroCents(cents) {
  const value = (Number(cents) || 0) / 100;
  return `${value.toFixed(2).replace('.', ',')} €`;
}




export function auctionBidsCollection(auctionId) {
  return `liveAuctions/${auctionId}/bids`;
}

export function auctionCurrentPriceCents(auction) {
  if (!auction) return 0;
  return Number.isInteger(auction.highestBidCents) ? auction.highestBidCents : auction.startPriceCents;
}

export function auctionMinNextBidCents(auction) {
  if (!auction) return 0;
  return Number.isInteger(auction.highestBidCents)
    ? auction.highestBidCents + auction.minRaiseCents
    : auction.startPriceCents;
}

export function auctionTimeLeftMs(auction, nowMs = Date.now()) {
  if (!auction || auction.status !== 'aperta') return 0;
  const end = Date.parse(auction.endsAt || '');
  return Number.isFinite(end) ? Math.max(0, end - nowMs) : 0;
}

export function auctionSummaryText(auction, product) {
  const price = auctionCurrentPriceCents(auction);
  const shipping = Number.isInteger(auction?.shippingCents) ? auction.shippingCents : (product?.shippingCents || 0);
  const total = shopTotalCents(price, shipping);
  return `🛍️ Mani nel Mondo Shop — vendita in diretta conclusa.\nProdotto: ${auction?.productName || product?.name || 'prodotto'}\nPrezzo finale: ${formatEuroCents(price)}\nSpedizione: ${formatEuroCents(shipping)}\nTotale: ${formatEuroCents(total)}\nPagamento e consegna si concordano qui in chat: in app non si paga.`;
}

export function createShopService(store, { accountService = null, chatService = null } = {}) {
  if (!store) throw new Error('createShopService richiede un archivio dati.');
  const nowIso = ms => new Date(ms).toISOString();

  return {
    isValidItalianVat,
    isSellerProfile,

    async activateSeller({ businessName, vat } = {}) {
      if (!accountService) return { ok: false, errors: ['Servizio account non disponibile.'] };
      const name = String(businessName ?? '').trim();
      const vatClean = String(vat ?? '').replace(/\s+/g, '');
      const errors = [];
      if (!name) errors.push('Scrivi la ragione sociale.');
      if (name.length > SHOP_LIMITS.businessName) errors.push(`Ragione sociale troppo lunga: massimo ${SHOP_LIMITS.businessName} caratteri.`);
      if (!isValidItalianVat(vatClean)) errors.push('Partita IVA non valida: servono 11 cifre con cifra di controllo corretta (solo controllo di formato).');
      if (errors.length) return { ok: false, errors };
      const updated = await accountService.updateProfile({
        sellerActive: true,
        sellerBusinessName: name,
        sellerVat: vatClean,
        sellerPlan: 'lancio_gratuito'
      });
      return updated;
    },

    async createProduct(owner, data = {}) {
      if (!isSellerProfile(owner)) return { ok: false, errors: ['Solo i commercianti attivi di Mani nel Mondo Shop possono creare prodotti.'] };
      const record = {
        ownerId: owner.id,
        ownerName: owner.name || '',
        name: String(data.name ?? '').trim(),
        priceCents: data.priceCents,
        shippingCents: data.shippingCents,
        photoUrl: String(data.photoUrl ?? ''),
        description: String(data.description ?? '').trim()
      };
      const errors = validateLiveProduct(record);
      if (errors.length) return { ok: false, errors };
      return store.insert('liveProducts', record);
    },

    async listProductsFor(ownerId) {
      const items = await store.list('liveProducts');
      return items.filter(p => String(p.ownerId) === String(ownerId));
    },

    async getProduct(productId) {
      return store.getById('liveProducts', productId);
    },

    async deleteProduct(owner, productId) {
      const product = await store.getById('liveProducts', productId);
      if (!product) return { ok: false, errors: ['Prodotto non trovato.'] };
      if (String(product.ownerId) !== String(owner?.id)) return { ok: false, errors: ['Puoi eliminare solo i tuoi prodotti.'] };
      return store.remove('liveProducts', productId);
    },

    async setShowcase(owner, live, productId) {
      if (!live || String(live.hostId) !== String(owner?.id)) return { ok: false, errors: ['Solo chi tiene la diretta può mettere un prodotto in vetrina.'] };
      if (productId) {
        const product = await store.getById('liveProducts', productId);
        if (!product || String(product.ownerId) !== String(owner.id)) return { ok: false, errors: ['Puoi mettere in vetrina solo i tuoi prodotti.'] };
      }
      return store.update('lives', live.id, { showcaseProductId: productId || '' });
    },

    async startAuction(seller, live, product, options = {}) {
      if (!isSellerProfile(seller)) return { ok: false, errors: ['Solo i commercianti attivi possono aprire un’asta.'] };
      if (!live || String(live.hostId) !== String(seller.id)) return { ok: false, errors: ['Puoi aprire un’asta solo nella tua diretta.'] };
      if (!product || String(product.ownerId) !== String(seller.id)) return { ok: false, errors: ['Puoi mettere all’asta solo i tuoi prodotti.'] };
      const nowMs = Number.isFinite(options.nowMs) ? options.nowMs : Date.now();
      const durationSec = AUCTION_DURATIONS_SEC.includes(options.durationSec) ? options.durationSec : 120;
      const record = {
        sellerId: seller.id,
        sellerName: seller.name || '',
        liveId: live.id,
        productId: product.id,
        productName: product.name,
        photoUrl: product.photoUrl || '',
        startPriceCents: options.startPriceCents,
        minRaiseCents: options.minRaiseCents,
        shippingCents: product.shippingCents,
        durationSec,
        mode: AUCTION_MODES.includes(options.mode) ? options.mode : 'fissa',
        reserveCents: Number.isInteger(options.reserveCents) && options.reserveCents > 0 ? options.reserveCents : null,
        status: 'aperta',
        outcome: null,
        highestBidCents: null,
        highestBidderId: null,
        highestBidderName: '',
        winnerId: null,
        startsAt: nowIso(nowMs),
        endsAt: nowIso(nowMs + durationSec * 1000),
        summarySentAt: null
      };
      const errors = validateLiveAuction(record);
      if (errors.length) return { ok: false, errors };
      return store.insert('liveAuctions', record);
    },

    async listAuctionsForLive(liveId) {
      const items = await store.list('liveAuctions');
      return items.filter(a => String(a.liveId) === String(liveId));
    },

    async openAuctionForLive(liveId) {
      const items = await this.listAuctionsForLive(liveId);
      return items.find(a => a.status === 'aperta') || null;
    },

    async getAuction(auctionId) {
      return store.getById('liveAuctions', auctionId);
    },

    async placeBid(auctionId, bidder, amountCents, nowMs = Date.now()) {
      const auction = await store.getById('liveAuctions', auctionId);
      if (!auction) return { ok: false, errors: ['Asta non trovata.'] };
      if (!bidder || !bidder.id) return { ok: false, errors: ['Devi essere registrato per rilanciare.'] };
      if (String(bidder.id) === String(auction.sellerId)) return { ok: false, errors: ['Il venditore non può rilanciare sulla propria asta.'] };
      if (auction.status !== 'aperta') return { ok: false, errors: ['Asta chiusa: non si può più rilanciare.'] };
      if (auctionTimeLeftMs(auction, nowMs) <= 0) return { ok: false, errors: ['Asta scaduta: non si può più rilanciare.'] };
      const minNext = auctionMinNextBidCents(auction);
      if (!Number.isInteger(amountCents) || amountCents < minNext) {
        return { ok: false, errors: [`Offerta troppo bassa: il minimo ora è ${formatEuroCents(minNext)} (offerta attuale + rilancio minimo).`] };
      }
      const bidErrors = validateAuctionBid({ bidderId: bidder.id, amountCents });
      if (bidErrors.length) return { ok: false, errors: bidErrors };
      const bid = await store.insert(auctionBidsCollection(auctionId), {
        bidderId: bidder.id,
        bidderName: bidder.name || '',
        amountCents
      });
      if (!bid.ok) return bid;
      const patch = {
        highestBidCents: amountCents,
        highestBidderId: bidder.id,
        highestBidderName: bidder.name || ''
      };
      // Asta prolungata: rilancio negli ultimi 10 secondi → il
      // timer riparte da 10 secondi.
      if (auction.mode === 'prolungata' && auctionTimeLeftMs(auction, nowMs) < AUCTION_ANTI_SNIPE_MS) {
        patch.endsAt = nowIso(nowMs + AUCTION_ANTI_SNIPE_MS);
      }
      const updated = await store.update('liveAuctions', auctionId, patch);
      return { ok: true, errors: [], item: updated.item, bid: bid.item };
    },

    async closeAuctionIfExpired(auctionId, nowMs = Date.now()) {
      const auction = await store.getById('liveAuctions', auctionId);
      if (!auction || auction.status !== 'aperta') return { ok: true, errors: [], item: auction, closedNow: false };
      if (auctionTimeLeftMs(auction, nowMs) > 0) return { ok: true, errors: [], item: auction, closedNow: false };
      let outcome = 'nessuna-offerta';
      let winnerId = null;
      if (Number.isInteger(auction.highestBidCents) && auction.highestBidderId) {
        if (Number.isInteger(auction.reserveCents) && auction.highestBidCents < auction.reserveCents) {
          outcome = 'riserva-non-raggiunta';
        } else {
          outcome = 'venduta';
          winnerId = auction.highestBidderId;
        }
      }
      const updated = await store.update('liveAuctions', auctionId, { status: 'chiusa', outcome, winnerId });
      return { ok: true, errors: [], item: updated.item, closedNow: true };
    },

    // Messaggio automatico di riepilogo in chat privata tra
    // venditore e vincitore. Lo invia il client del venditore o
    // del vincitore che vede per primo l'asta chiusa «venduta»;
    // il campo summarySentAt evita i doppioni.
    async sendAuctionSummaryIfNeeded(auctionId, me) {
      if (!chatService || !me) return { ok: false, errors: ['Chat non disponibile.'] };
      const auction = await store.getById('liveAuctions', auctionId);
      if (!auction || auction.status !== 'chiusa' || auction.outcome !== 'venduta' || auction.summarySentAt) {
        return { ok: true, errors: [], sent: false };
      }
      const isSeller = String(me.id) === String(auction.sellerId);
      const isWinner = String(me.id) === String(auction.winnerId);
      if (!isSeller && !isWinner) return { ok: true, errors: [], sent: false };
      const otherId = isSeller ? auction.winnerId : auction.sellerId;
      const otherName = isSeller ? (auction.highestBidderName || '') : (auction.sellerName || '');
      const opened = await chatService.openConversation({ id: me.id, name: me.name || '' }, { id: otherId, name: otherName });
      if (!opened.ok) return opened;
      const sent = await chatService.sendMessage(opened.item.id, { id: me.id, name: me.name || '' }, auctionSummaryText(auction));
      if (!sent.ok) return sent;
      try { await store.update('liveAuctions', auctionId, { summarySentAt: new Date().toISOString() }); } catch { /* riepilogo già inviato: il flag è un di più */ }
      return { ok: true, errors: [], sent: true };
    }
  };
}
