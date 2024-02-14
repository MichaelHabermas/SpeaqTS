export enum Gender {
    Male = 'MALE',
    Female = 'FEMALE',
    // TODO: how will we handle other genders?
}

export const genders: Gender[] = Object.values(Gender);
