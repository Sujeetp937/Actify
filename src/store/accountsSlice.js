import { createSlice } from '@reduxjs/toolkit';

// ---------------------------------------------------------------------------
// Dummy data generation
// ---------------------------------------------------------------------------

const INDUSTRIES = [
  'Real Estate Investment Trusts',
  'Hospital/Nursing Management',
  'EDP Services',
  'Automotive Aftermarket',
  'Industrial Specialties',
  'Package Goods/Cosmetics',
  'Industrial Machinery/Components',
  'n/a',
];

const FIRST_NAMES = [
  'Freda', 'Aloysius', 'Dalit', 'Kort', 'Hedd', 'Sheree', 'Hildegarde',
  'Hulda', 'Shae', 'Jana', 'Marcus', 'Petra', 'Kiran', 'Lena', 'Omar',
  'Yuki', 'Theo', 'Sofia', 'Bram', 'Cleo',
];

const EMAIL_DOMAINS = [
  'gmail.com', 'yahoo.com', 'outlook.com', 'proton.me', 'icloud.com', 'aol.com',
];

const WEBSITES = [
  'http://sun.com', 'http://i51.la', 'http://walmart.com', 'http://si.edu',
  'https://amazon.com', 'https://huffingtonpost.com', 'https://yandex.ru',
  'http://mayoclinic.com', 'https://jigem.jp', 'https://wikispaces.com',
];

const REMARKS = [
  'nulla nisi nunc', 'plateas dictumst', 'aget orci vehicula',
  'auctor gravida', 'quis turpis', 'elit ornare', 'sed viverra',
];

/**
 * Generates an array of 100 dummy account records.
 * Each record matches the table columns shown in the Actify UI mockup.
 */
const generateAccounts = () =>
  Array.from({ length: 100 }, (_, i) => {
    const baseName = FIRST_NAMES[i % FIRST_NAMES.length];
    const suffix = i >= FIRST_NAMES.length ? `_${Math.floor(i / FIRST_NAMES.length)}` : '';
    const accountName = baseName + suffix;
    const emailUser = accountName.toLowerCase().replace(/[^a-z]/g, '');

    return {
      id: i + 1,
      accountName,
      email: `${emailUser}${i + 1}@${EMAIL_DOMAINS[i % EMAIL_DOMAINS.length]}`,
      phone: String(4000000000 + ((i * 987654321) % 999999999)),
      website: WEBSITES[i % WEBSITES.length],
      industry: INDUSTRIES[i % INDUSTRIES.length],
      // Every 3rd account is inactive
      accountStatus: i % 3 !== 0,
      remark: REMARKS[i % REMARKS.length],
    };
  });

// ---------------------------------------------------------------------------
// Slice
// ---------------------------------------------------------------------------

const initialState = {
  /** Full dataset — all 100 accounts */
  data: generateAccounts(),
  /** Global search string applied across all columns */
  filter: '',
  /** Column key currently used for sorting, or empty string for no sort */
  sortCol: '',
  /** Sort direction: 'asc' | 'desc' */
  sortDir: 'asc',
};

const accountsSlice = createSlice({
  name: 'accounts',
  initialState,
  reducers: {
    /**
     * Update the global filter string.
     * Resets pagination to page 1 (handled in the component).
     */
    setFilter(state, action) {
      state.filter = action.payload;
    },

    /**
     * Toggle sort column / direction.
     * Clicking the same column flips direction; clicking a new column
     * resets to ascending.
     */
    setSort(state, action) {
      const col = action.payload;
      if (state.sortCol === col) {
        state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortCol = col;
        state.sortDir = 'asc';
      }
    },

    /**
     * Add a new account record.
     * The new id is one greater than the current maximum id.
     */
    addAccount(state, action) {
      const maxId = state.data.reduce((m, r) => Math.max(m, r.id), 0);
      state.data.push({ ...action.payload, id: maxId + 1 });
    },

    /**
     * Delete an account by id.
     */
    deleteAccount(state, action) {
      state.data = state.data.filter((r) => r.id !== action.payload);
    },

    /**
     * Edit an existing account in place.
     * Payload must include the original `id` field.
     */
    editAccount(state, action) {
      const idx = state.data.findIndex((r) => r.id === action.payload.id);
      if (idx !== -1) {
        state.data[idx] = { ...state.data[idx], ...action.payload };
      }
    },
  },
});

export const { setFilter, setSort, addAccount, deleteAccount, editAccount } =
  accountsSlice.actions;

export default accountsSlice.reducer;
