import { guideRoute } from '@/views/neighborhoods/guideRoute';

const route = guideRoute('washington');

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
