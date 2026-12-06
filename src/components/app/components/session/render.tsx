import { Button } from "react-aria-components";

import { FieldError } from "framework";

export default ({
  className,
  forms: {
    signIn: {
      fields: { password: passwordField, username: usernameField },
    },
  },
  handlers: { signIn, signOut, submit },
  i18n: {
    admin,
    guest,
    moderator,
    password,
    required,
    signIn: signInLabel,
    signOut: leave,
    title,
    user,
    username,
  },
  image,
  name,
  pending: { signIn: enteringDemo, signOut: leaving, submit: entering },
  signedIn,
}) => (
  <section
    className={className}
    aria-label={guest}
    aria-busy={entering || enteringDemo || leaving}
  >
    {signedIn ? (
      <div itemType="https://schema.org/Person" itemScope>
        <img alt="" height="32" itemProp="image" src={image} width="32" />
        <span itemProp="name">{name}</span>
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
            <input
              aria-describedby="sign-in-username-error"
              autoComplete="username"
              field={usernameField}
              required
            />
          </label>
          <FieldError field={usernameField} id="sign-in-username-error">
            {required}
          </FieldError>
          <label>
            {password}
            <input
              aria-describedby="sign-in-password-error"
              autoComplete="current-password"
              field={passwordField}
              type="password"
              required
            />
          </label>
          <FieldError field={passwordField} id="sign-in-password-error">
            {required}
          </FieldError>
          <Button
            aria-busy={entering}
            className=""
            isPending={entering || enteringDemo || leaving}
            type="submit"
          >
            {signInLabel}
          </Button>
        </form>
        <Button
          aria-busy={enteringDemo}
          className=""
          isPending={entering || enteringDemo || leaving}
          onPress={signIn}
          type="button"
          value="emilys"
        >
          {admin}
        </Button>
        <Button
          aria-busy={enteringDemo}
          className=""
          isPending={entering || enteringDemo || leaving}
          onPress={signIn}
          type="button"
          value="oliviaw"
        >
          {moderator}
        </Button>
        <Button
          aria-busy={enteringDemo}
          className=""
          isPending={entering || enteringDemo || leaving}
          onPress={signIn}
          type="button"
          value="averyp"
        >
          {user}
        </Button>
      </div>
    )}
  </section>
);
