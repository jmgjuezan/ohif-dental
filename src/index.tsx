import { id } from './id';

const ohif = {
  layout: '@ohif/extension-default.layoutTemplateModule.viewerLayout',
};

function modeFactory({ modeConfiguration }) {
  return {
    id,
    routeName: 'dental',
    displayName: 'Dental',
    routes: [
      {
        path: 'dental',
        layoutTemplate: () => {
          return {
            id: ohif.layout,
          };
        },
      },
    ],
  ...modeConfiguration,
  };
}

export const mode = {
  id,
  modeFactory,
};

export default mode;
