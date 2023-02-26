import { fireEvent, screen, userEvent, waitFor } from '@testing-library/react';
import { onPress, render } from '@testing-library/react-native';
import React from 'react';
import renderer from 'react-test-renderer';

import { ButtonMain } from './index';

describe('<ButtonMain />', () => {
    test('Sanity Test: Is Running', () => {
        const test1 = 1;
        expect(test1).toBe(1);
        expect(test1).not.toBe(2);
    });

    it('renders correctly', () => {
        const tree = renderer.create(<ButtonMain title='Click' onPress={() => 1} />).toJSON();
        expect(tree).toMatchSnapshot();
    });

    it('has 1 child', () => {
        const tree = renderer.create(<ButtonMain title='Click' onPress={() => 1} />).toJSON();
        expect(tree.children.length).toBe(1);
    });

    // test('calls onPress prop when clicked', () => {
    //     render(<ButtonMain title='Click me' onPress={() => 1} />);

    //     waitFor(() => {
    //         const placeholder = screen.queryAllByPlaceholderText('Click');
    //         console.log('PH', placeholder);
    //     });
    //     const handleClick = jest.fn();
    //     const { getByText } = render(<ButtonMain title='Click' onPress={() => 1} />);

    //     expect(getByText(/Click/i)).toBeTruthy();
    //     fireEvent.click(getByText(/click/i));
    //     expect(handleClick).toHaveBeenCalledTimes(1);
    // });
});

// describe('ButtonMain', () => {
// it('test the only function', () => {
//     const wrapper = renderer.create(<ButtonMain title='Test' onPress={() => 1} />);
//     // const inst = wrapper.getInstance();
//     expect(wrapper).toMatchSnapshot();
// });
// test('renders correctly', () => {
//     const tree = renderer.create(<ButtonMain title='Test' onPress={() => 1} />).toJSON();
//     expect(tree).toMatchSnapshot();
// });
//     // it('should render the title prop', () => {
//     //     const { getByText } = render(<ButtonMain title='Test' onPress={() => 1} />);
//     //     expect(getByText('Test')).toBeTruthy();
//     // });
//     it('has 1 child', () => {
//         const tree2 = renderer.create(<ButtonMain title='Test' onPress={() => 1} />).toJSON();
//         expect(tree2.children.length).toBe(1);
//     });
// });
