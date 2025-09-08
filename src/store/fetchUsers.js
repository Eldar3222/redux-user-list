import { 
  usersLoadingAction, 
  usersSuccessAction, 
  usersErrorAction 
} from "./users"

export const fetchUsers = () => async (dispatch) => {
  dispatch(usersLoadingAction())
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users")
    const data = await response.json()
    dispatch(usersSuccessAction(data))
  } catch (error) {
    dispatch(usersErrorAction(error.message))
  }
}
