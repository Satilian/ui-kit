import { Nav, type NavProps, type NavItem } from '../nav';
export interface AnchorItem extends Omit<NavItem, 'href'> {
  href: string;
}
export interface AnchorProps extends Omit<NavProps, 'items' | 'orientation'> {
  items: AnchorItem[];
}
export function Anchor(props: AnchorProps) {
  return <Nav aria-label="On this page" {...props} orientation="vertical" />;
}
