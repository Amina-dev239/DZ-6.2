import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
const URL = 'https://rickandmortyapi.com/api/character/'
export const fetchCharacters = createAsyncThunk(
  'characters/fetchCharacters',
  async (filters, { rejectWithValue }) => {
    try {
      const { page, name, status, species } = filters
      const statusParam = status === 'all' ? '' : status

      const response = await fetch(
        `${URL}?page=${page}&name=${name}&status=${statusParam}&species=${species}`
      )

      const data = await response.json()

      if (!response.ok) {
        if (response.status === 404) {
          return { results: [], info: { pages: 0, count: 0 } }
        }
        throw new Error(data.error || 'Ошибка загрузки персонажей')
      }

      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const charactersSlice = createSlice({
  name: 'characters',
  initialState: {
    characters: [],
    status: 'idle', // idle | loading | succeeded | failed
    error: null,
    info: { pages: 0, count: 0 },
    filters: {
      page: 1,
      name: '',
      status: 'all', // alive | dead | unknown | all
      species: '',
    },
    current: null, // выбранный персонаж для страницы деталей
  },
  reducers: {
    setPage(state, action) {
      state.filters.page = action.payload
    },
    setName(state, action) {
      state.filters.name = action.payload
      state.filters.page = 1
    },
    setStatus(state, action) {
      state.filters.page = 1
      state.filters.status = action.payload
    },
    setSpecies(state, action) {
      state.filters.page = 1
      state.filters.species = action.payload
    },
    clearCurrent(state) {
      state.current = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCharacters.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchCharacters.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.characters = action.payload.results
        state.info = action.payload.info
      })
      .addCase(fetchCharacters.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
  },
})

export const { setPage, setName, setStatus, setSpecies, clearCurrent } =
  charactersSlice.actions

export default charactersSlice.reducer
