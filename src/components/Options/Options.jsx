import css from './Options.module.css';

const FEEDBACK_TYPES = ['good', 'neutral', 'bad'];

const Options = ({ updateFeedback, resetFeedback, totalFeedback }) => {
  return (
    <div className={css.options}>
      {FEEDBACK_TYPES.map(type => (
        <button
          key={type}
          type="button"
          className={css.button}
          onClick={() => updateFeedback(type)}
        >
          {type[0].toUpperCase() + type.slice(1)}
        </button>
      ))}
      {totalFeedback > 0 && (
        <button
          type="button"
          className={`${css.button} ${css.reset}`}
          onClick={resetFeedback}
        >
          Reset
        </button>
      )}
    </div>
  );
};

export default Options;
