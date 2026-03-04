import React, { useEffect } from 'react';
import { Modal } from 'antd';

const SuccessModal = ({
    visible,
    onClose,
    title = "Product added Successfully",
    message = "Your request has been completed"
}) => {
    useEffect(() => {
        if (visible) {
            const timer = setTimeout(() => {
                onClose();
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [visible, onClose]);

    return (
        <Modal
            open={visible}
            onCancel={onClose}
            footer={null}
            closable={false}
            width={undefined}
            className="w-full max-w-[95%] sm:max-w-[440px]"
            centered
            maskClosable={true}
            styles={{
                body: {
                    padding: '32px 24px sm:padding-48px 32px',
                    paddingBlock: '40px',
                    borderRadius: '12px',
                    textAlign: 'center',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.05)'
                }
            }}
        >
            <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-green-500 rounded-full flex justify-center items-center mb-6">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 13L9 17L19 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>

                <h2 className="text-2xl font-bold text-zinc-900 m-0 mb-3">
                    {title}
                </h2>

                <p className="text-base text-zinc-500 m-0">
                    {message}
                </p>
            </div>
        </Modal>
    );
};

export default SuccessModal;
