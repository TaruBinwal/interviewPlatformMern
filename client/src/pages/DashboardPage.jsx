import { useState } from "react";

import { useNavigate } from "react-router-dom";

import authStore from "../store/authStore";
import {
  createRoom,
} from "../features/room/roomApi";

function DashboardPage() {

  const navigate = useNavigate();

  const user =
    authStore(
      (state) => state.user
    );

  const logout =
    authStore(
      (state) => state.logout
    );

  const [roomId, setRoomId] =
    useState("");

  const handleLogout = () => {

    logout();

    navigate("/login");

  };

  const handleJoinRoom = () => {

    if (!roomId.trim()) return;

    navigate(`/room/${roomId}`);

  };

  const handleCreateRoom =
  async () => {

    try {

      const room =
        await createRoom();

      navigate(
        `/room/${room.roomId}`
      );

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="min-h-screen bg-zinc-950 text-white">

      {/* NAVBAR */}

      <header className="border-b border-zinc-800">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div>

            <h1 className="text-xl font-bold">

              Interview Platform

            </h1>

            <p className="text-sm text-zinc-400">

              Realtime collaboration

            </p>

          </div>

          <button
            onClick={handleLogout}
            className="
              bg-zinc-900
              border border-zinc-800
              px-4 py-2
              rounded-xl
              hover:bg-zinc-800
              transition
            "
          >

            Logout

          </button>

        </div>

      </header>

      {/* CONTENT */}

      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* HERO */}

        <section className="mb-10">

          <h2 className="text-4xl font-bold">

            Welcome back
            {user?.username
              ? `, ${user.username}`
              : ""}

          </h2>

          <p className="text-zinc-400 mt-3 max-w-2xl">

            Create realtime interview rooms,
            collaborate with candidates,
            and conduct seamless technical interviews.

          </p>

        </section>

        {/* ACTION GRID */}

        <section className="grid md:grid-cols-2 gap-6">

          {/* CREATE ROOM */}

          <div
            className="
              bg-zinc-900
              border border-zinc-800
              rounded-3xl
              p-8
            "
          >

            <h3 className="text-2xl font-semibold">

              Create Interview Room

            </h3>

            <p className="text-zinc-400 mt-3">

              Start a realtime coding session with video collaboration.

            </p>

            <button
             onClick={handleCreateRoom}
              className="
                mt-8
                bg-indigo-600
                hover:bg-indigo-500
                transition
                px-6 py-3
                rounded-xl
                font-medium
              "
            >

              Create Room

            </button>

          </div>

          {/* JOIN ROOM */}

          <div
            className="
              bg-zinc-900
              border border-zinc-800
              rounded-3xl
              p-8
            "
          >

            <h3 className="text-2xl font-semibold">

              Join Interview Room

            </h3>

            <p className="text-zinc-400 mt-3">

              Enter an existing room ID to join a live session.

            </p>

            <input
              type="text"
              placeholder="Enter Room ID"
              value={roomId}
              onChange={(e) =>
                setRoomId(
                  e.target.value
                )
              }
              className="
                w-full
                mt-6
                bg-zinc-950
                border border-zinc-800
                rounded-xl
                px-4 py-3
                outline-none
                focus:border-indigo-500
              "
            />

            <button
              onClick={handleJoinRoom}
              className="
                mt-5
                w-full
                bg-indigo-600
                hover:bg-indigo-500
                transition
                py-3
                rounded-xl
                font-medium
              "
            >

              Join Room

            </button>

          </div>

        </section>

        {/* RECENT SESSIONS */}

        <section className="mt-10">

          <div
            className="
              bg-zinc-900
              border border-zinc-800
              rounded-3xl
              p-8
            "
          >

            <h3 className="text-2xl font-semibold">

              Recent Sessions

            </h3>

            <p className="text-zinc-400 mt-3">

              Your recent interview activity will appear here.

            </p>

            <div
              className="
                mt-8
                border border-dashed border-zinc-700
                rounded-2xl
                p-10
                text-center
                text-zinc-500
              "
            >

              No recent sessions yet.

            </div>

          </div>

        </section>

      </main>

    </div>

  );

}

export default DashboardPage;