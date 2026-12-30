import React from "react";
import { Composition, Folder } from "remotion";
import { Bloque01Prehistoria } from "./Bloque01Prehistoria";
import { Bloque02Fluviales } from "./Bloque02Fluviales";
import { Bloque03Grecia } from "./Bloque03Grecia";
import { Bloque04RomaPatrimonio } from "./Bloque04RomaPatrimonio";

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="04MTIC-Videos-5min">
      <Composition
        id="Bloque01Prehistoria"
        component={Bloque01Prehistoria}
        durationInFrames={300 * 24}
        fps={24}
        width={1920}
        height={1080}
        defaultProps={{ voiceSrc: "" }}
      />
      <Composition
        id="Bloque02Fluviales"
        component={Bloque02Fluviales}
        durationInFrames={300 * 24}
        fps={24}
        width={1920}
        height={1080}
        defaultProps={{ voiceSrc: "" }}
      />
      <Composition
        id="Bloque03Grecia"
        component={Bloque03Grecia}
        durationInFrames={300 * 24}
        fps={24}
        width={1920}
        height={1080}
        defaultProps={{ voiceSrc: "" }}
      />
      <Composition
        id="Bloque04RomaPatrimonio"
        component={Bloque04RomaPatrimonio}
        durationInFrames={300 * 24}
        fps={24}
        width={1920}
        height={1080}
        defaultProps={{ voiceSrc: "" }}
      />
    </Folder>
  );
};
