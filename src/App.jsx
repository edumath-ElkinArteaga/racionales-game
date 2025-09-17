import React, { useState } from "react";
import Game from "./components/Game";
import AvatarSelect from "./components/AvatarSelect";

export default function App() {
  const [avatar, setAvatar] = useState(null);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {!avatar ? (
          <AvatarSelect onSelect={setAvatar} />
        ) : (
          <Game avatar={avatar} onBack={() => setAvatar(null)} />
        )}
      </div>
    </div>
  );
}
