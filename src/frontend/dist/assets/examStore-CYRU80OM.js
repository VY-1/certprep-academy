import { e as React } from "./index-GkwhbHml.js";
const createStoreImpl = (createState) => {
  let state;
  const listeners = /* @__PURE__ */ new Set();
  const setState = (partial, replace) => {
    const nextState = typeof partial === "function" ? partial(state) : partial;
    if (!Object.is(nextState, state)) {
      const previousState = state;
      state = (replace != null ? replace : typeof nextState !== "object" || nextState === null) ? nextState : Object.assign({}, state, nextState);
      listeners.forEach((listener) => listener(state, previousState));
    }
  };
  const getState = () => state;
  const getInitialState = () => initialState;
  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
  const api = { setState, getState, getInitialState, subscribe };
  const initialState = state = createState(setState, getState, api);
  return api;
};
const createStore = (createState) => createState ? createStoreImpl(createState) : createStoreImpl;
const identity = (arg) => arg;
function useStore(api, selector = identity) {
  const slice = React.useSyncExternalStore(
    api.subscribe,
    React.useCallback(() => selector(api.getState()), [api, selector]),
    React.useCallback(() => selector(api.getInitialState()), [api, selector])
  );
  React.useDebugValue(slice);
  return slice;
}
const createImpl = (createState) => {
  const api = createStore(createState);
  const useBoundStore = (selector) => useStore(api, selector);
  Object.assign(useBoundStore, api);
  return useBoundStore;
};
const create = (createState) => createState ? createImpl(createState) : createImpl;
const useExamStore = create((set) => ({
  session: null,
  startSession: (versionId, examId, questions, timeLimitMinutes, timerEnabled = true, instantSolutionEnabled = true) => set({
    session: {
      versionId,
      examId,
      questions,
      currentQuestionIndex: 0,
      answers: {},
      submitted: {},
      startTime: Date.now(),
      isComplete: false,
      timeLimitMinutes,
      timerEnabled,
      instantSolutionEnabled
    }
  }),
  selectAnswer: (questionId, optionIndex) => set((state) => {
    if (!state.session || state.session.submitted[questionId]) return state;
    return {
      session: {
        ...state.session,
        answers: { ...state.session.answers, [questionId]: optionIndex }
      }
    };
  }),
  submitAnswer: (questionId) => set((state) => {
    if (!state.session) return state;
    return {
      session: {
        ...state.session,
        submitted: { ...state.session.submitted, [questionId]: true }
      }
    };
  }),
  goToQuestion: (index) => set((state) => {
    if (!state.session) return state;
    return { session: { ...state.session, currentQuestionIndex: index } };
  }),
  goToNext: () => set((state) => {
    if (!state.session) return state;
    const next = state.session.currentQuestionIndex + 1;
    const atLast = next >= state.session.questions.length;
    return {
      session: {
        ...state.session,
        currentQuestionIndex: atLast ? state.session.currentQuestionIndex : next
      }
    };
  }),
  completeExam: () => set((state) => {
    if (!state.session) return state;
    return { session: { ...state.session, isComplete: true } };
  }),
  clearSession: () => set({ session: null })
}));
export {
  useExamStore as u
};
