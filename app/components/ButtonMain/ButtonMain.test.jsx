describe('Sanity Test: ButtonMain', () => {
    test('Is Running', () => {
        const test1 = 1;
        expect(test1).toBe(1);
        expect(test1).not.toBe(2);
    });
});

// describe('ButtonMain', () => {
//     // import { render } from '@testing-library/react-native';
//     import React from 'react';
//     import renderer from 'react-test-renderer';

//     import { ButtonMain } from './index';
//     //     test('renders correctly', () => {
//     //         const tree = renderer.create(<ButtonMain title='Test' onPress={() => 1} />).toJSON();
//     //         expect(tree).toMatchSnapshot();
//     //     });
//     //     // it('should render the title prop', () => {
//     //     //     const { getByText } = render(<ButtonMain title='Test' onPress={() => 1} />);
//     //     //     expect(getByText('Test')).toBeTruthy();
//     //     // });
//     it('has 1 child', () => {
//         const tree2 = renderer.create(<ButtonMain title='Test' onPress={() => 1} />).toJSON();
//         expect(tree2.children.length).toBe(1);
//     });
// });
