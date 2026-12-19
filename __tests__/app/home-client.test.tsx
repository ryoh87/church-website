// Copyright 2026 Poiema Ministries. All Rights Reserved.

import { render, screen } from '@testing-library/react';

import HomeClient from '@/app/home-client';

describe('HomeClient', () => {
  it('shows the poiema definition in the hero', () => {
    render(<HomeClient coreValues={[]} />);

    expect(screen.getByText('poiema')).toBeInTheDocument();
    expect(
      screen.getByText('Greek word for workmanship or masterpiece'),
    ).toBeInTheDocument();
  });
});
