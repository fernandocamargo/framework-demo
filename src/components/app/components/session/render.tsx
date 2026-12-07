import { Button } from "react-aria-components";

import { FieldError } from "framework";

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
    close: closeLabel,
    demos,
    guest,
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
  const problem = submitProblem ?? demoProblem;

  return (
    <section
      className={className}
      aria-label={guest}
      aria-busy={entering || enteringDemo || leaving}
    >
      {popoverId && (
        <button popoverTarget={popoverId} type="button">
          {signedIn ? (
            <span itemType="https://schema.org/Person" itemScope>
              <img alt="" height="24" itemProp="image" src={image} width="24" />
              <span itemProp="name">{name}</span>
            </span>
          ) : (
            signInLabel
          )}
        </button>
      )}
      <div id={popoverId} popover={popoverId ? "auto" : undefined}>
        {popoverId && (
          <header>
            <h2>{guest}</h2>
            <button
              aria-label={closeLabel}
              popoverTarget={popoverId}
              popoverTargetAction="hide"
              type="button"
            >
              <span aria-hidden="true">×</span>
              {closeLabel}
            </button>
          </header>
        )}
        {signedIn ? (
          <div>
            {!popoverId && (
              <span itemType="https://schema.org/Person" itemScope>
                <img
                  alt=""
                  height="24"
                  itemProp="image"
                  src={image}
                  width="24"
                />
                <span itemProp="name">{name}</span>
              </span>
            )}
            <Button
              aria-busy={leaving}
              className=""
              isPending={entering || enteringDemo || leaving}
              onPress={signOut}
              type="button"
            >
              {leave}
            </Button>
          </div>
        ) : (
          <div>
            <form aria-label={title} onSubmit={submit} noValidate>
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
              <Button
                aria-busy={entering}
                className=""
                isPending={entering || enteringDemo || leaving}
                type="submit"
              >
                {signInLabel}
              </Button>
            </form>
            <small>{demos}</small>
            <Button
              aria-busy={enteringDemo}
              aria-label={admin}
              className=""
              isPending={entering || enteringDemo || leaving}
              onPress={signIn}
              type="button"
              value="emilys"
            >
              <span>Emily</span>
              <small>{adminRole}</small>
            </Button>
            <Button
              aria-busy={enteringDemo}
              aria-label={moderator}
              className=""
              isPending={entering || enteringDemo || leaving}
              onPress={signIn}
              type="button"
              value="oliviaw"
            >
              <span>Olivia</span>
              <small>{moderatorRole}</small>
            </Button>
            <Button
              aria-busy={enteringDemo}
              aria-label={user}
              className=""
              isPending={entering || enteringDemo || leaving}
              onPress={signIn}
              type="button"
              value="averyp"
            >
              <span>Avery</span>
              <small>{userRole}</small>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};
