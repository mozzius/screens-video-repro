import { useVideoPlayer, VideoView } from "expo-video";
import { useRef } from "react";
import { Button, ScrollView, Text } from "react-native";

const VIDEO =
  "https://video.bsky.app/watch/did%3Aplc%3Ap2cp5gopk7mgjegy6wadk3ep/bafkreiaia2doego53jxul6io6a4hj46uuxtgfojc4rwxh4z3vbsjkn5xd4/playlist.m3u8";

export default function IndexScreen() {
  const player = useVideoPlayer(VIDEO, (player) => {
    player.loop = true;
    player.muted = true;
    player.play();
  });
  const ref = useRef<VideoView>(null);

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 12, gap: 8 }}
    >
      <VideoView
        ref={ref}
        player={player}
        style={{ width: "100%", aspectRatio: 16 / 9 }}
      />
      <Button
        title="Enter fullscreen"
        onPress={() => ref.current?.enterFullscreen()}
      />
      <Text>
        Repro instructions: Open the video in fullscreen. You can see you you
        can swipe *down* to dismiss the fullscreen player. However, if you swipe
        *up*, it snaps back to place and freezes, accepting no more user input.
        You have to restart the app to get out of this state.
      </Text>
      <Text>
        Downgrading RNS to v4.16.0 fixes the issue, so it was introduced in
        v4.17.0
      </Text>
    </ScrollView>
  );
}
