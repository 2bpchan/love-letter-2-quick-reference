// Love Letter 2nd Edition — card reference data
// qty = number of copies of this exact card design in a full deck

const CARDS = [
  { id: 'guard', name: 'Guard', value: 1, qty: 5, img: 'assets/cards/guard.png',
    desc: 'Choose a player & name a card. If correct, they are eliminated.' },
  { id: 'maid', name: 'Maid', value: 1, qty: 5, img: 'assets/cards/maid.png',
    desc: 'Choose 2 players to exchange hands. You may choose yourself.' },

  { id: 'clown', name: 'Clown', value: 2, qty: 2, img: 'assets/cards/clown.png',
    desc: 'Choose another player and look at their hand.' },
  { id: 'fortune-teller', name: 'Fortune Teller', value: 2, qty: 2, img: 'assets/cards/fortune-teller.png',
    desc: 'Look at the top card of the deck. You may exchange it with your hand.' },

  { id: 'knight', name: 'Knight', value: 3, qty: 2, img: 'assets/cards/knight.png',
    desc: 'Secretly compare hands with a player. Lower value is eliminated.' },
  { id: 'merchant', name: 'Merchant', value: 3, qty: 2, img: 'assets/cards/merchant.png',
    desc: 'Choose a player. If the strength of their hand is 3 or less, they are eliminated.' },

  { id: 'priestess', name: 'Priestess', value: 4, qty: 2, img: 'assets/cards/priestess.png',
    desc: 'Until your next turn, you are protected from card effects.' },
  { id: 'butler', name: 'Butler', value: 4, qty: 2, img: 'assets/cards/butler.png',
    desc: 'If this card is in your discard add 2 to the strength of your card in hand.' },

  { id: 'wizard', name: 'Wizard', value: 5, qty: 2, img: 'assets/cards/wizard.png',
    desc: 'Choose a player to discard and draw a new card. You may choose yourself.' },
  { id: 'scholar', name: 'Scholar', value: 5, qty: 2, img: 'assets/cards/scholar.png',
    desc: 'Secretly compare hands with a player. Higher value is eliminated.' },

  { id: 'general', name: 'General', value: 6, qty: 1, img: 'assets/cards/general.png',
    desc: 'Choose another player and exchange hands with them.' },
  { id: 'favorite-dog', name: 'Favorite Dog', value: 6, qty: 1, img: 'assets/cards/favorite-dog.png',
    desc: 'Cannot be played. (If your other card is Countess, you may choose one to play.)' },

  { id: 'minister', name: 'Minister', value: 7, qty: 1, img: 'assets/cards/minister.png',
    desc: 'If the total strength of your hand is 12 or more, you are eliminated.' },
  { id: 'queen-dowager', name: 'Queen Dowager', value: 7, qty: 1, img: 'assets/cards/queen-dowager.png',
    desc: 'If the total strength of your discard pile is 5 or more, you are eliminated.' },
  { id: 'marchioness', name: 'Marchioness', value: 7, qty: 1, img: 'assets/cards/marchioness.png',
    desc: 'If the total strength of your hand is 12 or more, you must play this.' },

  { id: 'princess-discard', name: 'Princess', value: 8, qty: 1, img: 'assets/cards/princess-discard.png',
    desc: 'If you discard this card, you are eliminated.' },
  { id: 'prince', name: 'Prince', value: 8, qty: 1, img: 'assets/cards/prince.png',
    desc: 'If you discard this card, you are eliminated.' },
  { id: 'princess-return', name: 'Princess', value: 8, qty: 1, img: 'assets/cards/princess-return.png',
    desc: 'If you are eliminated, draw a card and return to the game.' },
  { id: 'princess-roundend', name: 'Princess', value: 8, qty: 1, img: 'assets/cards/princess-roundend.png',
    desc: 'If discarded, you are eliminated and the round ends immediately.' },
  { id: 'countess', name: 'Countess', value: 8, qty: 1, img: 'assets/cards/countess.png',
    desc: 'Cannot be played. When no more cards are in deck, you are eliminated.' },

  { id: 'town-girl', name: 'Town Girl', value: 0, qty: 1, img: 'assets/cards/town-girl.png',
    desc: 'At the end of the round, the strength of this card becomes 7.' },
  { id: 'king', name: 'King', value: 'X', qty: 1, img: 'assets/cards/king.png',
    desc: 'If you draw this card you are eliminated immediately.' },
];

const VALUE_ORDER = [0, 1, 2, 3, 4, 5, 6, 7, 8, 'X'];
