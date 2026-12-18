import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';

import ProjectsPage from '@/components/pages/ProjectsPage';

vi.mock('yet-another-react-lightbox', () => ({
  default: ({
    slides,
    close,
  }: {
    slides: { src: string; alt: string }[];
    close: () => void;
  }) => (
    <div role='dialog' aria-label={slides[0].alt} data-src={slides[0].src}>
      <button type='button' onClick={close}>
        Close
      </button>
    </div>
  ),
}));

it('combines category and technology search and clears both from an empty result', () => {
  render(<ProjectsPage />);
  const search = screen.getByRole('searchbox', { name: 'Search projects' });
  const all = screen.getByRole('button', { name: 'All' });
  const total = screen.getAllByRole('listitem').length;

  fireEvent.click(screen.getByRole('button', { name: 'Tools' }));
  fireEvent.change(search, { target: { value: '  #KOTLIN   native ' } });

  expect(screen.getByRole('status')).toHaveTextContent('1 project');
  expect(
    screen.getByRole('link', { name: 'GitHub for React Native Frame Grab' }),
  ).toHaveAttribute(
    'href',
    'https://github.com/LordRonz/react-native-frame-grab',
  );
  expect(
    screen.getByRole('link', { name: 'npm for React Native Frame Grab' }),
  ).toHaveAttribute(
    'href',
    'https://www.npmjs.com/package/react-native-frame-grab',
  );

  fireEvent.click(screen.getByRole('button', { name: 'Apps' }));
  expect(screen.getByText('No projects found')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));

  expect(search).toHaveValue('');
  expect(search).toHaveFocus();
  expect(all).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getAllByRole('listitem')).toHaveLength(total);
});

it('loads only the requested preview after filtering and closes it', async () => {
  render(<ProjectsPage />);
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  fireEvent.change(screen.getByRole('searchbox'), {
    target: { value: 'waste' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Preview Risaikuru' }));
  expect(
    await screen.findByRole('dialog', { name: 'Risaikuru screenshot' }),
  ).toHaveAttribute('data-src', '/images/projects/risaikuru.png');
  fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(screen.getByRole('searchbox')).toHaveValue('waste');
});
