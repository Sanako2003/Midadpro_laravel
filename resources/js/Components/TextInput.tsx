import {
    ForwardedRef,
    forwardRef,
    InputHTMLAttributes,
    MutableRefObject,
    useEffect,
    useRef,
} from 'react';

function setInputRef(
    forwardedRef: ForwardedRef<HTMLInputElement>,
    value: HTMLInputElement | null,
) {
    if (typeof forwardedRef === 'function') {
        forwardedRef(value);
    } else if (forwardedRef) {
        (forwardedRef as MutableRefObject<HTMLInputElement | null>).current =
            value;
    }
}

export default forwardRef(function TextInput(
    {
        type = 'text',
        className = '',
        isFocused = false,
        ...props
    }: InputHTMLAttributes<HTMLInputElement> & { isFocused?: boolean },
    ref: ForwardedRef<HTMLInputElement>,
) {
    const input = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
        if (isFocused) {
            input.current?.focus();
        }
    }, [isFocused]);

    return (
        <input
            {...props}
            type={type}
            className={
                'rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 ' +
                className
            }
            ref={(element) => {
                input.current = element;
                setInputRef(ref, element);
            }}
        />
    );
});
