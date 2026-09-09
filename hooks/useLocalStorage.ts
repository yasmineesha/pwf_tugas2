'use client';

import {useSyncExternalStore, useCallback} from 'react';

function subscribe(callback: () => void) {
    window.addEventListener('storage', callback);
    window.addEventListener('local-storage', callback);

    return () => {
        window.removeEventListener('storage', callback);
        window.removeEventListener('local-storage', callback);
    };
}

export function useLocalStorage<T>(key: string, initialValue: T) {
    const getSnapshot = (): string => {
        try {
            const item = window.localStorage.getItem(key);
            return item !== null ? item : JSON.stringify(initialValue);
        } catch (error) {
            return JSON.stringify(initialValue);
        }
    };

    const getServerSnapshot = (): string => {
        return JSON.stringify(initialValue);
    };

    const rawValue = useSyncExternalStore (subscribe, getSnapshot, getServerSnapshot);
    const storedValue: T = JSON.parse(rawValue);


    const setValue = useCallback(
        (value: T | ((val: T) => T)) => {
            try {
                const item = window.localStorage.getItem(key);
                const current: T = item !== null ? JSON.parse(item) : initialValue;
                const nextValue = value instanceof Function ? value(current) : value;

                window.localStorage.setItem(key, JSON.stringify(nextValue));
                window.dispatchEvent(new Event('local-storage-update'));
            } catch (error) {
                console.error(`Gagal menyimpan ke localStirage untuk key "$(key)":`, error);
            }
        },
        [key, initialValue]
    );

    return [storedValue, setValue] as const;
}