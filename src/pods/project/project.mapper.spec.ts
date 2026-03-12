import * as apiModel from './api/project.api-model';
import * as viewModel from './project.vm';
import { mapProjectFromApiToVm } from './project.mapper';

describe('project.mapper specs', () => {
  it('should return an empty project when input is null', () => {

    const apiProject = null;


    const result = mapProjectFromApiToVm(apiProject);


    expect(result.id).toBe('');
    expect(result.name).toBe('');
  });

  it('should map a valid project from API to View Model', () => {

const apiProject: apiModel.Project = {
      id: '1',
      name: 'Project 1',
      externalId: 'ext-01',
      comments: 'Comments test',
      isActive: true,
      employees: [],
    };

    const result = mapProjectFromApiToVm(apiProject);


    expect(result.id).toBe('1');
    expect(result.name).toBe('Project 1');
  });
});
