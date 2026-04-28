import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './index';

describe('Button Component', () => {
  it('should render children correctly', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('should call onClick handler when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should be disabled when the disabled prop is true', () => {
    render(<Button disabled>Disabled Button</Button>);
    const button = screen.getByText('Disabled Button');
    expect(button).toBeDisabled();
  });

  it('should apply the correct variant class', () => {
    const { container } = render(<Button variant="danger">Danger Button</Button>);
    const button = container.querySelector('button');
    expect(button).toHaveClass('button-danger');
  });

  it('should apply custom className', () => {
    render(<Button className="custom-class">Custom Class</Button>);
    const button = screen.getByText('Custom Class');
    expect(button).toHaveClass('custom-class');
  });
});
