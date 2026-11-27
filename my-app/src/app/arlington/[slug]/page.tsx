import { guideRoute } from '@/views/neighborhoods/guideRoute';

const route = guideRoute('arlington');

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
