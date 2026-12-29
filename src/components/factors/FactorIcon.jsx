import {
  Waypoints,
  Route,
  Building2,
  TrainFrontTunnel,
  Factory,
  Layers,
} from 'lucide-react';

const ICON_MAP = {
  Waypoints,
  Route,
  Building2,
  TrainFrontTunnel,
  Factory,
};

export default function FactorIcon({ name, className = 'h-5 w-5' }) {
  const Icon = ICON_MAP[name] || Layers;
  return <Icon className={className} aria-hidden="true" />;
}
