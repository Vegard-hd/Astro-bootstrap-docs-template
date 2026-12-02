// Icons from the bootstrap-icons package (https://icons.getbootstrap.com).
// Each icon is imported as raw SVG, so only the icons listed here end up in the build.
// To add an icon: add an import line below and an entry in `icons`.
import arrowLeft from 'bootstrap-icons/icons/arrow-left.svg?raw';
import arrowRight from 'bootstrap-icons/icons/arrow-right.svg?raw';
import book from 'bootstrap-icons/icons/book.svg?raw';
import check2 from 'bootstrap-icons/icons/check2.svg?raw';
import checkLg from 'bootstrap-icons/icons/check-lg.svg?raw';
import chevronDown from 'bootstrap-icons/icons/chevron-down.svg?raw';
import circleHalf from 'bootstrap-icons/icons/circle-half.svg?raw';
import copy from 'bootstrap-icons/icons/copy.svg?raw';
import cpu from 'bootstrap-icons/icons/cpu.svg?raw';
import exclamationOctagon from 'bootstrap-icons/icons/exclamation-octagon.svg?raw';
import exclamationTriangle from 'bootstrap-icons/icons/exclamation-triangle.svg?raw';
import folder from 'bootstrap-icons/icons/folder.svg?raw';
import house from 'bootstrap-icons/icons/house.svg?raw';
import infoCircle from 'bootstrap-icons/icons/info-circle.svg?raw';
import lightbulb from 'bootstrap-icons/icons/lightbulb.svg?raw';
import list from 'bootstrap-icons/icons/list.svg?raw';
import moonStars from 'bootstrap-icons/icons/moon-stars.svg?raw';
import personCircle from 'bootstrap-icons/icons/person-circle.svg?raw';
import search from 'bootstrap-icons/icons/search.svg?raw';
import sun from 'bootstrap-icons/icons/sun.svg?raw';
import threeDots from 'bootstrap-icons/icons/three-dots.svg?raw';
import translate from 'bootstrap-icons/icons/translate.svg?raw';

export const icons = {
	'arrow-left': arrowLeft,
	'arrow-right': arrowRight,
	book,
	check2,
	'check-lg': checkLg,
	'chevron-down': chevronDown,
	'circle-half': circleHalf,
	copy,
	cpu,
	'exclamation-octagon': exclamationOctagon,
	'exclamation-triangle': exclamationTriangle,
	folder,
	house,
	'info-circle': infoCircle,
	lightbulb,
	list,
	'moon-stars': moonStars,
	'person-circle': personCircle,
	search,
	sun,
	'three-dots': threeDots,
	translate,
};

export type IconName = keyof typeof icons;
