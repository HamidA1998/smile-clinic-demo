import {Composition} from "remotion";

import {ClinicReel} from "./compositions/clinic-reel";
import {reelConfigs} from "./data/reels";

export function RemotionRoot() {
  return (
    <>
      {reelConfigs.map((config) => (
        <Composition
          key={config.id}
          id={config.id}
          component={ClinicReel}
          durationInFrames={config.id === "yoursmile-whitening" ? 450 : config.id === "yoursmile-invisalign" ? 600 : 750}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{config}}
        />
      ))}
    </>
  );
}
