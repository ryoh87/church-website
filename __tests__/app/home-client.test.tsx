// Copyright 2026 Poiema Ministries. All Rights Reserved.

import { render, screen } from '@testing-library/react';

import HomeClient from '@/app/home-client';

describe('HomeClient', () => {
  it('shows the poiema definition in the hero', () => {
    render(<HomeClient coreValues={[]} />);

    expect(screen.getByText('poiema')).toBeInTheDocument();
    expect(screen.getByText("poy'-eh-mah")).toBeInTheDocument();
    expect(
      screen.getByText('Greek word for workmanship or masterpiece'),
    ).toBeInTheDocument();
    expect(screen.getByText(/I\. that which has been made/)).toBeInTheDocument();
    expect(screen.getByText(/II\. a work/)).toBeInTheDocument();
    expect(
      screen.getByText(/A\. of the works of God as a creator/),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Know Jesus and make him known as poiema.'),
    ).toBeInTheDocument();
  });

  it('shows welcome, core value cards, and visit/bulletin links', () => {
    render(
      <HomeClient
        coreValues={[
          {
            id: 1,
            title: 'Experience God Through Worship',
            description:
              'We believe worship is the foundation of our faith. More text here.',
          },
        ]}
      />,
    );

    expect(screen.getByText('Welcome to Poiema Ministries')).toBeInTheDocument();
    expect(
      screen.getByText('Experience God Through Worship'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('We believe worship is the foundation of our faith.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Plan Your Visit' })).toHaveAttribute(
      'href',
      '/plan-your-visit',
    );
    expect(
      screen.getByRole('link', { name: "This Sunday's Bulletin" }),
    ).toHaveAttribute('href', '/bulletins');
  });
});
