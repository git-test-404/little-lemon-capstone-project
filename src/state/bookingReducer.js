export function bookingReducer(state, action) {
  switch (action.type) {
    case "SET_DATE":
      return {
        ...state,
        availableDates: action.payload,
      };

    case "UpdateTimes":
      return {
        ...state,
        availableTimes: action.payload,
      };

    case "SET_GUESTS":
      return {
        ...state,
        guests: action.payload,
      };

    case "SET_OCCASION":
      return {
        ...state,
        occasion: action.payload,
      };

    default:
      return state;
  }
}
