// Components every MDX page can use without importing them.
// `a` replaces Markdown links and `img` Markdown images; the rest are used as tags,
// for example <Callout>.
import Badge from './Badge.astro';
import Callout from './Callout.astro';
import CardGrid from './CardGrid.astro';
import ContentImage from './ContentImage.astro';
import Link from './Link.astro';
import LinkCard from './LinkCard.astro';
import Steps from './Steps.astro';
import Tab from './Tab.astro';
import Tabs from './Tabs.astro';

export const mdxComponents = {
	a: Link,
	img: ContentImage,
	Badge,
	Callout,
	CardGrid,
	LinkCard,
	Steps,
	Tab,
	Tabs,
};
