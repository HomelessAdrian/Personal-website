import style from "./style.module.scss";

const Background = () => {
  return (
    <div className={style.background} aria-hidden="true">
      <div className={style.corners}>
        {Array.from({ length: 4 }, (_, index) => (
          <div className={style.corner} key={index} />
        ))}
      </div>

      <div className={style.center}>
        {Array.from({ length: 6 }, (_, index) => (
          <div className={style.blob} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Background;
