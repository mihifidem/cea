import { userMock } from '../data/userMock';


export const getUserData = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(userMock);
        }, 500);
    });
};