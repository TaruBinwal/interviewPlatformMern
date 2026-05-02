import { create } from "zustand";

const roomStore = create((set) => ({

  participants: [],

  messages: [],

  code: "// Start coding...",

  setParticipants:
    (participants) => {

      set({
        participants,
      });

    },

  addMessage:
    (message) => {

      set((state) => ({

        messages: [
          ...state.messages,
          message,
        ],

      }));

    },

  setCode:
    (code) => {

      set({ code });

    },

}));

export default roomStore;