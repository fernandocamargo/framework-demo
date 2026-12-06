import Seismic from "./components/seismic";
import Trams from "./components/trams";

export default ({ className, i18n: { title } }) => (
  <div className={className}>
    <h2>{title}</h2>
    <Trams />
    <Seismic />
  </div>
);
