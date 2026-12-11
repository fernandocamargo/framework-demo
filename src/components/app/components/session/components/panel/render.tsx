import { FieldError } from "framework";

import { panelState } from "./helpers/prevent";

export default ({
  className,
  failed: { signIn: demoProblem, submit: submitProblem },
  forms: {
    signIn: {
      fields: { password: passwordField, username: usernameField },
    },
  },
  handlers: { signIn, signOut, submit },
  i18n: {
    admin,
    demos,
    moderator,
    password,
    problems: { password: passwordProblem, username: usernameProblem },
    roles: { admin: adminRole, moderator: moderatorRole, user: userRole },
    signIn: signInLabel,
    signOut: leave,
    title,
    user,
    username,
  },
  image,
  name,
  pending: { signIn: enteringDemo, signOut: leaving, submit: entering },
  popoverId,
  signedIn,
}) => {
  const { busy, flag, onDemo, onSignOut, onSubmit, onSubmitClick, problem } =
    panelState(
      entering,
      enteringDemo,
      leaving,
      submitProblem,
      demoProblem,
      signIn,
      signOut,
      submit,
    );

  return signedIn ? (
    <div className={className} aria-busy={busy}>
      {!popoverId && (
        <span itemType="https://schema.org/Person" itemScope>
          <img alt="" height="24" itemProp="image" src={image} width="24" />
          <span itemProp="name">{name}</span>
        </span>
      )}
      <button
        aria-busy={leaving}
        aria-disabled={flag}
        className=""
        data-pending={flag}
        onClick={onSignOut}
        type="button"
      >
        {leave}
      </button>
    </div>
  ) : (
    <div className={className} aria-busy={busy}>
      <form onSubmit={onSubmit} aria-label={title} noValidate>
        <label>
          {username}
          <input autoComplete="username" field={usernameField} required />
        </label>
        <FieldError field={usernameField}>{usernameProblem}</FieldError>
        <label>
          {password}
          <input
            autoComplete="current-password"
            field={passwordField}
            type="password"
            required
          />
        </label>
        <FieldError field={passwordField}>{passwordProblem}</FieldError>
        {problem && <p role="alert">{problem.message}</p>}
        <button
          aria-busy={entering}
          aria-disabled={flag}
          className=""
          data-pending={flag}
          onClick={onSubmitClick}
          type="submit"
        >
          {signInLabel}
        </button>
      </form>
      <small>{demos}</small>
      <button
        aria-busy={enteringDemo}
        aria-disabled={flag}
        aria-label={admin}
        className=""
        data-pending={flag}
        onClick={onDemo}
        type="button"
        value="emilys"
      >
        <span>Emily</span>
        <small>{adminRole}</small>
      </button>
      <button
        aria-busy={enteringDemo}
        aria-disabled={flag}
        aria-label={moderator}
        className=""
        data-pending={flag}
        onClick={onDemo}
        type="button"
        value="oliviaw"
      >
        <span>Olivia</span>
        <small>{moderatorRole}</small>
      </button>
      <button
        aria-busy={enteringDemo}
        aria-disabled={flag}
        aria-label={user}
        className=""
        data-pending={flag}
        onClick={onDemo}
        type="button"
        value="averyp"
      >
        <span>Avery</span>
        <small>{userRole}</small>
      </button>
    </div>
  );
};
