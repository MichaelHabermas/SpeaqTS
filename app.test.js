describe('Sanity Test: APP', () => {
    test('Is Running', () => {
        const test1 = 1;
        expect(test1).toBe(1);
        expect(test1).not.toBe(2);
    });
});
