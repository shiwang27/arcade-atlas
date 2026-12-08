# Unity integration

Arcade Atlas is already structured as the frontend shell for a Unity WebGL game hub. The current UI contains a playable local Neon Drift browser build in the same embed slot and keeps the Unity integration boundary in one place: `GameModal` in `src/App.tsx`.

## Connect a Unity WebGL build

1. Build your Unity project for WebGL.
2. Copy the generated build folder into `public/unity/neon-drift/`, replacing the local browser demo.
3. Set `VITE_UNITY_BUILD_URL` if the build is hosted at a different URL.
4. Set the API base URL with `VITE_API_BASE_URL` when you add a real C# API.

Example replacement inside `GameModal`:

```tsx
<iframe
  title={`${game.title} Unity build`}
  src={import.meta.env.VITE_UNITY_BUILD_URL ?? "/unity/neon-drift/index.html"}
  className="unity-frame"
  allow="autoplay; fullscreen"
/>
```

## Suggested Unity project setup

```text
Unity/
  Assets/
    Scenes/NeonDrift.unity
    Scripts/
      GameSession.cs
      LeaderboardClient.cs
```

The resume-ready version should show:

- a playable 2D or 3D game loop;
- a score submission flow;
- a clear game-over state;
- a WebGL build that loads from the hub;
- a short README explaining the architecture and tradeoffs.

The frontend currently uses local demo data so the site can be reviewed without a backend. The included browser build is playable with A/D or arrow keys and can be swapped for a Unity-generated WebGL build without changing the product surface. That makes it easy to add ASP.NET Core later without changing the product surface.
