import { useEffect, useState } from "react";

import Editor from "@monaco-editor/react";

import { useNavigate, useParams } from "react-router-dom";

import authStore from "../store/authStore";

import roomStore from "../store/roomStore";

import socket from "../services/socket/socketClient";

function RoomPage() {

  const navigate = useNavigate();

  const { roomId } = useParams();

  const token =
    authStore(
      (state) => state.token
    );
// const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OWY0NDk1MWVlY2I1MDdkNTBiM2NkNDQiLCJpYXQiOjE3Nzc2NDQ2NzYsImV4cCI6MTc3ODI0OTQ3Nn0.Jk5jZaqOyp6ZWiIbDGnIbtSwkRwrRV-49VApN7_8-sc";
  const {
    participants,
    setParticipants,

    messages,
    addMessage,

    code,
    setCode,

  } = roomStore();

  const [chatInput, setChatInput] =
    useState("");

  useEffect(() => {
     console.log("TOKEN:", token);
    socket.auth = {
      token,
    };

    socket.connect();
    socket.on("connect", () => {
  console.log("CONNECTED", socket.id);
});

socket.on("disconnect", (reason) => {
  console.log("DISCONNECTED:", reason);
});

socket.on("connect_error", (err) => {
  console.log("CONNECT ERROR:", err.message);
});

    socket.emit(
      "ROOM_JOIN",
      {
        roomId,
      }
    );

    socket.on(
      "ROOM_PARTICIPANTS",
      ({ participants }) => {

        setParticipants(
          participants
        );

      }
    );

    socket.on(
      "CHAT_RECEIVE",
      (message) => {

        addMessage(message);

      }
    );

    socket.on(
      "CODE_UPDATED",
      ({ code }) => {

        setCode(code);

      }
    );

    socket.on(
      "CODE_SYNC",
      ({ code }) => {

        setCode(code);

      }
    );

    socket.on(
      "ROOM_ERROR",
      ({ message }) => {

        alert(message);

        navigate("/dashboard");

      }
    );

    return () => {

      socket.emit(
        "ROOM_LEAVE",
        {
          roomId,
        }
      );

      socket.disconnect();

      socket.off(
        "ROOM_PARTICIPANTS"
      );

      socket.off(
        "CHAT_RECEIVE"
      );

      socket.off(
        "CODE_UPDATED"
      );

      socket.off(
        "CODE_SYNC"
      );

      socket.off(
        "ROOM_ERROR"
      );

    };

  }, []);

  const handleSendMessage =
    () => {

      if (!chatInput.trim())
        return;

      socket.emit(
        "CHAT_SEND",
        {
          roomId,

          message:
            chatInput,
        }
      );

      setChatInput("");

    };

  const handleLeaveRoom =
    () => {

      navigate("/dashboard");

    };

  return (

    <div className="min-h-screen bg-zinc-950 text-white flex flex-col">

      {/* TOPBAR */}

      <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-6">

        <div>

          <h1 className="font-semibold">

            Interview Room

          </h1>

          <p className="text-sm text-zinc-400">

            Room ID: {roomId}

          </p>

        </div>

        <button
          onClick={
            handleLeaveRoom
          }
          className="
            bg-red-500/20
            text-red-400
            border border-red-500/30
            px-4 py-2
            rounded-xl
            hover:bg-red-500/30
            transition
          "
        >

          Leave Room

        </button>

      </header>

      {/* MAIN */}

      <div className="flex-1 grid lg:grid-cols-[320px_1fr] overflow-hidden">

        {/* SIDEBAR */}

        <aside
          className="
            border-r border-zinc-800
            flex flex-col
            overflow-hidden
          "
        >

          {/* VIDEO */}

          <div className="p-4 border-b border-zinc-800">

            <h2 className="font-semibold mb-4">

              Video Session

            </h2>

            <div
              className="
                bg-zinc-900
                rounded-2xl
                h-48
                flex items-center justify-center
                text-zinc-500
              "
            >

              Video Stream

            </div>

          </div>

          {/* PARTICIPANTS */}

          <div className="p-4 flex-1 overflow-auto">

            <h2 className="font-semibold mb-4">

              Participants

            </h2>

            <div className="space-y-3">

              {participants.map(
                (participant) => (

                  <div
                    key={
                      participant.socketId
                    }
                    className="
                      bg-zinc-900
                      border border-zinc-800
                      rounded-xl
                      p-3
                    "
                  >

                    {
                      participant.username
                    }

                  </div>

                )
              )}

            </div>

          </div>

        </aside>

        {/* EDITOR + CHAT */}

        <div className="grid grid-rows-[1fr_260px] overflow-hidden">

          {/* EDITOR */}

          <div className="overflow-hidden">

            <Editor
              height="100%"
              language="javascript"
              theme="vs-dark"
              value={code}
              onChange={(value) => {

                setCode(value);

                socket.emit(
                  "CODE_CHANGE",
                  {
                    roomId,

                    code: value,
                  }
                );

              }}
            />

          </div>

          {/* CHAT */}

          <div
            className="
              border-t border-zinc-800
              bg-zinc-950
              flex flex-col
            "
          >

            {/* MESSAGES */}

            <div className="flex-1 p-4 overflow-auto space-y-3">

              {messages.map(
                (message) => (

                  <div
                    key={message.id}
                    className="
                      bg-zinc-900
                      rounded-xl
                      p-3
                      w-fit
                      max-w-[80%]
                    "
                  >

                    <p className="text-sm text-indigo-400">

                      {
                        message.username
                      }

                    </p>

                    <p className="mt-1 break-words">

                      {
                        message.message
                      }

                    </p>

                  </div>

                )
              )}

            </div>

            {/* INPUT */}

            <div className="p-4 border-t border-zinc-800 flex gap-3">

              <input
                type="text"

                value={chatInput}

                onChange={(e) =>
                  setChatInput(
                    e.target.value
                  )
                }

                placeholder="Send message..."

                className="
                  flex-1
                  bg-zinc-900
                  border border-zinc-800
                  rounded-xl
                  px-4 py-3
                  outline-none
                  focus:border-indigo-500
                "
              />

              <button
                onClick={
                  handleSendMessage
                }
                className="
                  bg-indigo-600
                  hover:bg-indigo-500
                  transition
                  px-6
                  rounded-xl
                  font-medium
                "
              >

                Send

              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default RoomPage;