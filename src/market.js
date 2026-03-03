import { store, actions } from './store.js';
import { db } from './database.js';
import { FACTIONS, getPoliticalStandingEffect } from './data/factions.js';
import { createOptimizedImage } from './image-utils.js';
import { setupTabs, toggleModal, createFlipCard } from './ui/ui-utils.js';
import { toastSafe } from './helpers/quick-wins.js';

export class MarketManager {
    constructor() {
        this.listingsContainer = null;
        this.inventoryContainer = null;
        this.balanceDisplay = null;
        this.currentFilter = 'all';
        this.searchTerm = '';
        this.unsubscribeMarket = null;
    }

    init() {
        this.listingsContainer = document.getElementById('market-listings');
        this.inventoryContainer = document.getElementById('inventory-list');
        this.balanceDisplay = document.getElementById('market-balance');

        const closeBtn = document.getElementById('close-market-btn');
        if (closeBtn) closeBtn.addEventListener('click', () => this.close());

        const searchInput = document.getElementById('market-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchTerm = e.target.value;
                this.loadListings();
            });
        }

        const restoreBtn = document.getElementById('restore-purchases-btn');
        if (restoreBtn) {
            restoreBtn.addEventListener('click', () => {
                toastSafe("Synchronizing with Coalition Data Vault... Simulation assets restored.", 'info');
                this.loadMarketData();
            });
        }

        setupTabs('market-filter-btn', 'active', (filter) => {
            this.currentFilter = filter;
            this.loadListings();
        });
    }

    async open() {
        toggleModal('market-modal', true);
        await this.loadMarketData();

        // Subscribe for real-time updates
        if (this.unsubscribeMarket) this.unsubscribeMarket();
        this.unsubscribeMarket = db.subscribeMarketListings((listings) => {
            this.handleMarketUpdate(listings);
        });
    }

    close() {
        toggleModal('market-modal', false);
        if (this.unsubscribeMarket) {
            this.unsubscribeMarket();
            this.unsubscribeMarket = null;
        }
    }

    async handleMarketUpdate(listings) {
        if (!this.listingsContainer) return;
        const { matchesMarketFilter } = await import('./data/market-filters.js');
        const filtered = listings.filter(l => matchesMarketFilter(l, this.currentFilter, this.searchTerm));
        this.renderListings(filtered);
    }

    async loadMarketData() {
        try {
            // Update balance
            const account = await db.getAccount();
            if (this.balanceDisplay) {
                this.balanceDisplay.innerText = account.balance;
            }
            store.dispatch({ type: actions.SET_CREDITS, payload: account.balance });

            // Load listings
            await this.loadListings();
            
            // Load inventory
            await this.loadInventory();
        } catch (e) {
            console.error('Market Load Error:', e);
        }
    }

    async loadListings() {
        if (!this.listingsContainer) return;

        try {
            const listings = await db.getMarketListings();
            
            if (!listings || listings.length < 3) {
                await db.seedMarket();
                return; // Subscription will trigger re-render
            }

            const { matchesMarketFilter } = await import('./data/market-filters.js');
            const filtered = listings.filter(l => matchesMarketFilter(l, this.currentFilter, this.searchTerm));
            this.renderListings(filtered);
        } catch (e) {
            console.error("Market Listings Error", e);
            this.listingsContainer.innerHTML = '<div style="color:#f00; padding:20px;">Market Offline. Database Error.</div>';
        }
    }

    renderListings(filtered) {
        this.listingsContainer.innerHTML = '';
        
        if (filtered.length === 0) {
            this.listingsContainer.innerHTML = '<div style="color:#555; padding:20px; text-align:center; font-size:12px;">No systems match current filters or search term.</div>';
            return;
        }

        filtered.forEach(listing => {
            const card = createFlipCard(listing.item_data, {
                price: listing.price,
                actionText: `BUY FOR ${listing.price} UNI`,
                onAction: () => this.handlePurchase(listing),
                imageUtil: createOptimizedImage
            });
            this.listingsContainer.appendChild(card);
        });
    }

    async handlePurchase(listing) {
        try {
            const standings = await db.getFactionStandings();
            const factionId = listing.seller_id || 'spaceforce';
            const factionStanding = standings[factionId] || 0;
            const effect = getPoliticalStandingEffect(factionStanding);
            
            if (factionStanding < -50) {
                const sellerName = listing.seller?.split(' ')[0].toUpperCase() || "FACTION";
                throw new Error(`${sellerName} EMBARGO: You are barred from purchasing hardware from this source.`);
            }

            await db.purchaseListing(listing.id);
            
            // Gain standing with seller on purchase
            await db.updateFactionStanding(factionId, 5);
            
            toastSafe(`Purchase successful: ${listing.item_data?.name || 'item'}`, 'success');
            
            // Reload market and update parent UI
            await this.loadMarketData();
            
            // Trigger parent game to reload user data
            if (window.game) {
                await window.game.loadUserData();
            }
        } catch (e) {
            toastSafe(`Purchase failed: ${e.message}`, 'error');
        }
    }

    async loadInventory() {
        if (!this.inventoryContainer) return;

        const equipped = await db.getEquipped();
        const equippedIds = new Set(
            Object.values(equipped || {})
                .filter(Boolean)
                .map(e => e?.id)
                .filter(Boolean)
        );

        const inventory = await db.getInventory();
        this.inventoryContainer.innerHTML = '';

        if (inventory.length === 0) {
            this.inventoryContainer.innerHTML = '<div style="color:#555; padding:10px; font-size:12px;">Storage empty. Acquire systems via Depot above.</div>';
            return;
        }

        inventory.forEach(item => {
            const wrapper = document.createElement('div');
            wrapper.style.position = 'relative';

            const card = createFlipCard(item.item_data, {
                actionText: 'LIST FOR SALE',
                actionClass: 'sell-item-btn',
                imageUtil: createOptimizedImage,
                onAction: async () => {
                    const price = prompt(`Establish market price for ${item.item_data.name} in UNI credits:`, '100');
                    if (price && !isNaN(price) && parseInt(price) > 0) {
                        try {
                            await db.createListing(item.id, parseInt(price));
                            this.loadMarketData();
                            if (window.game) window.game.loadUserData();
                        } catch (e) { alert(`Listing failed: ${e.message}`); }
                    }
                }
            });
            // Apply standard compact sizing for inventory rows
            card.style.height = '260px';
            card.style.minWidth = '180px';

            wrapper.appendChild(card);
            if (item?.id && equippedIds.has(item.id)) {
                const badge = document.createElement('div');
                badge.innerText = 'EQUIPPED';
                badge.style.cssText = 'position:absolute; left:10px; top:10px; font-size:9px; padding:3px 8px; border-radius:3px; border:1px solid rgba(6,249,249,0.6); color:#0ff; background:rgba(0,255,255,0.08); font-family:Orbitron; letter-spacing:1px;';
                badge.style.pointerEvents = 'none';
                wrapper.appendChild(badge);
            }

            this.inventoryContainer.appendChild(wrapper);
        });
    }
}