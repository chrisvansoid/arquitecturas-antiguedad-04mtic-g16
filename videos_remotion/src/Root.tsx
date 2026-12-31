import React from "react";
import { Composition, Folder } from "remotion";
import { Bloque01Prehistoria, type BloqueVideoProps } from "./Bloque01Prehistoria";
import { Bloque02Fluviales } from "./Bloque02Fluviales";
import { Bloque03Grecia } from "./Bloque03Grecia";
import { Bloque04RomaPatrimonio } from "./Bloque04RomaPatrimonio";
import { buildActTimings } from "./utils/timing";

const FPS = 24;

function calcDuration(defaults: readonly number[]) {
  return ({ props }: { props: BloqueVideoProps }) => {
    const durs = props.actDurationsSec && props.actDurationsSec.length > 0 ? props.actDurationsSec : defaults;
    const { totalFrames } = buildActTimings(durs, FPS);
    return { durationInFrames: totalFrames };
  };
}

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="04MTIC-Videos-Dinamicos">
      <Composition
        id="Bloque01Prehistoria"
        component={Bloque01Prehistoria}
        durationInFrames={277 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{
          actDurationsSec: [57, 55, 56, 56, 49],
          voiceFiles: [],
        }}
        calculateMetadata={calcDuration([57, 55, 56, 56, 49])}
      />
      <Composition
        id="Bloque02Fluviales"
        component={Bloque02Fluviales}
        durationInFrames={275 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{
          actDurationsSec: [56, 59, 61, 52, 43],
          voiceFiles: [],
        }}
        calculateMetadata={calcDuration([56, 59, 61, 52, 43])}
      />
      <Composition
        id="Bloque03Grecia"
        component={Bloque03Grecia}
        durationInFrames={269 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{
          actDurationsSec: [59, 52, 52, 52, 50],
          voiceFiles: [],
        }}
        calculateMetadata={calcDuration([59, 52, 52, 52, 50])}
      />
      <Composition
        id="Bloque04RomaPatrimonio"
        component={Bloque04RomaPatrimonio}
        durationInFrames={284 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{
          actDurationsSec: [52, 57, 53, 57, 61],
          voiceFiles: [],
        }}
        calculateMetadata={calcDuration([52, 57, 53, 57, 61])}
      />
    </Folder>
  );
};
