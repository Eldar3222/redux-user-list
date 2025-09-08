const defaultState = {
  users: [],
  loading: false,
  error: null
}

const USERS_SUCCESS = "USERS_SUCCESS"
const USERS_ERROR = "USERS_ERROR"
const USERS_LOADING = "USERS_LOADING"

export const usersReducer = (state = defaultState, action) => {
  switch (action.type) {
    case USERS_SUCCESS:
      return { ...state, loading: false, users: action.payload }
    case USERS_ERROR:
      return { ...state, loading: false, error: action.payload }
    case USERS_LOADING:
      return { ...state, loading: true, error: null }
    default:
      return state
  }
}

export const usersSuccessAction = (payload) => ({ type: USERS_SUCCESS, payload })
export const usersErrorAction = (payload) => ({ type: USERS_ERROR, payload })
export const usersLoadingAction = () => ({ type: USERS_LOADING })
