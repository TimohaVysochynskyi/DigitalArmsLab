import { useState } from "react";

import type { Weapon } from "@/features/arsenal";

import AudioPlayer from "./AudioPlayer";
import GuideFigure from "./GuideFigure";
import css from "./GuideSection.module.css";

type GuideSectionProps = {
  weapon: Weapon | null;
};

const GuideSection = ({ weapon }: GuideSectionProps) => {
  const audioUrl = weapon?.audioUrl;

  /* Пам'ятаємо, ЯКА доріжка грає: плеєр, що зникає разом з озвучкою (дрон), уже не
     скаже «пауза», а гід не має й далі говорити. */
  const [playingUrl, setPlayingUrl] = useState<string | null>(null);
  const [prevAudioUrl, setPrevAudioUrl] = useState(audioUrl);
  if (audioUrl !== prevAudioUrl) {
    setPrevAudioUrl(audioUrl);
    setPlayingUrl(null);
  }
  const isTalking = !!audioUrl && playingUrl === audioUrl;

  return (
    <>
      <div className={css.container}>
        <div className={css.guideImageWrapper}>
          <div className={css.guideGradient} />
          <GuideFigure className={css.guideImage} isTalking={isTalking} />
        </div>
        <div className={css.content}>
          <p className={css.title}>[ Голосовий гід ]</p>
          <p className={css.description}>
            Розказує про модель <br />
            <span>{weapon?.name ?? ""}</span>
          </p>
          {audioUrl ? (
            <AudioPlayer
              className={css.audioPlayer}
              src={audioUrl}
              onPlayChange={(isPlaying) =>
                setPlayingUrl(isPlaying ? audioUrl : null)
              }
            />
          ) : (
            weapon && <p className={css.voicePending}>Озвучка готується</p>
          )}
        </div>
      </div>
    </>
  );
};

export default GuideSection;
