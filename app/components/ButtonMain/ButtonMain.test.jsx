import { cleanup, fireEvent, render } from '@testing-library/react-native';
import React from 'react';
import renderer from 'react-test-renderer';

import { ButtonMain } from './index';

describe('<ButtonMain />', () => {
    afterEach(cleanup);

    it('Sanity Test: Is Running', () => {
        const test1 = 1;
        expect(test1).toBe(1);
        expect(test1).not.toBe(2);
    });

    it('renders correctly', () => {
        const tree = renderer.create(<ButtonMain text='Click' onPress={() => 1} testID={'Foo'} />).toJSON();
        expect(tree).toMatchSnapshot();
    });

    it('has 1 child', () => {
        const tree = renderer.create(<ButtonMain text='Click' onPress={() => 1} testID={'Foo'} />).toJSON();
        expect(tree.children.length).toBe(1);
    });

    // it('waitFor text', async () => {
    //     render(<ButtonMain text='Click' onPress={() => 1} testID={'Foo'} />);

    //     await waitFor(() => {
    //         const placeholder = screen.queryAllByText('Click');
    //         console.log('PH', placeholder);
    //     });
    // });

    it('calls onPress prop when clicked 2', async () => {
        const onPressEvent = jest.fn();
        onPressEvent.mockReturnValue('Link on press invoked');

        const component = render(<ButtonMain text='Click' onPress={onPressEvent} testID={'Foo'} />);

        const toggleButton = await component.getByTestId('Foo');
        expect(toggleButton.props.children).not.toBe(0);

        expect(toggleButton).toBeTruthy();

        fireEvent.press(toggleButton);
        expect(onPressEvent.mock.calls.length).toBe(1);
    });

    it('should render the text prop', () => {
        const { getByText } = render(<ButtonMain text='Test' onPress={() => 1} testID={'Foo'} />);
        expect(getByText('Test')).toBeTruthy();
    });
});
