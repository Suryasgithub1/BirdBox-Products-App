import React, { useState } from 'react';
import { Modal, Button, Radio, Typography, Divider } from 'antd';

const { Text, Paragraph } = Typography;

const ItemDetailsModal = ({ visible, item, onClose, onProceed }) => {
    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);

    if (!item) return null;

    return (
        <Modal
            open={visible}
            onCancel={onClose}
            footer={null}
            width={undefined}
            className="w-full max-w-[95%] sm:max-w-[440px]"
            style={{ top: 20 }}
            styles={{ body: { padding: 0 } }}
        >

            <div className="h-40 sm:h-50 bg-[#DBEDDB] flex items-center justify-center overflow-hidden">
                <img
                    src={item.image}
                    alt={item.name}
                    className="max-h-full max-w-full object-contain p-2"
                />
            </div>

            <div className="p-4 sm:p-5">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-base font-semibold text-zinc-900 m-0 mb-0.5">{item.name}</h3>
                        <Text type="secondary" className="text-[13px]">{item.vendor}</Text>
                    </div>
                    <span className="text-base font-semibold text-primary m-0">${item.price}</span>
                </div>

                <Paragraph type="secondary" className="mt-3 leading-snug text-[13px] mb-0">
                    This is a placeholder description. The authentic styling matches the deep purple interactive markers layout mapped across the webapp flow.
                </Paragraph>

                <div className="mt-5 flex flex-col sm:flex-row gap-6">
                    <div className="flex-1">
                        <Text strong className="block mb-2">Select Color:</Text>
                        <Radio.Group value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)} className="flex flex-wrap">
                            {['Black', 'White', 'Blue'].map((color) => (
                                <Radio.Button key={color} value={color} className="mr-2 mb-2 rounded-md">
                                    {color}
                                </Radio.Button>
                            ))}
                        </Radio.Group>
                    </div>

                    <div className="flex-1">
                        <Text strong className="block mb-2">Select Size:</Text>
                        <Radio.Group value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)} className="flex flex-wrap">
                            {[32, 34, 36, 38].map((size) => (
                                <Radio.Button key={size} value={size} className="mr-2 mb-2 rounded-md">
                                    {size}
                                </Radio.Button>
                            ))}
                        </Radio.Group>
                    </div>
                </div>

                <Divider className="my-6" />

                <div className="flex justify-end gap-3">
                    <Button size="large" onClick={onClose} className="rounded-md">Back</Button>
                    <Button
                        size="large"
                        type="primary"
                        onClick={() => onProceed({ size: selectedSize, color: selectedColor })}
                        className="bg-primary border-none rounded-md"
                        disabled={!selectedSize || !selectedColor}
                    >
                        Send Item
                    </Button>
                </div>
            </div>
        </Modal>
    );
};

export default ItemDetailsModal;
