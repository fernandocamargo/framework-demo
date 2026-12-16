import { PopoverBody } from "framework/ui";

import { Panel } from "./helpers/panel";

export default ({
  className,
  i18n: { close: closeLabel, guest, loading, signIn: signInLabel },
  image,
  name,
  popoverId,
  signedIn,
}) => (
  <section className={className} aria-label={guest}>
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
    <div
      data-react-aria-top-layer={popoverId ? "true" : undefined}
      id={popoverId}
      popover={popoverId ? "auto" : undefined}
    >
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
      <PopoverBody
        fallback={
          <div aria-busy="true">
            <output data-loading-text="">{loading}</output>
            <ul aria-hidden="true">
              <li />
              <li />
              <li />
            </ul>
          </div>
        }
        popoverId={popoverId}
      >
        <Panel
          image={image}
          name={name}
          popoverId={popoverId}
          signedIn={signedIn}
        />
      </PopoverBody>
    </div>
  </section>
);
