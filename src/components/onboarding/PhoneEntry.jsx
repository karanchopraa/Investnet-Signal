import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';

export default function PhoneEntry({ onNext }) {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [otp, setOtp] = useState(new Array(6).fill(''));
    const [step, setStep] = useState('phone'); // 'phone' or 'otp'

    const handlePhoneSubmit = (e) => {
        e.preventDefault();
        setStep('otp');
    };

    const handleOtpChange = (element, index) => {
        if (element.value === undefined) return;
        // Allow only numbers
        if (isNaN(element.value)) return;

        const newOtp = [...otp];
        newOtp[index] = element.value;
        setOtp(newOtp);

        // Focus next input
        if (element.nextSibling && element.value) {
            element.nextSibling.focus();
        }
    };

    return (
        <div className="flex flex-col h-full">
            {step === 'phone' ? (
                <>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Verify your number</h2>
                    <div className="flex-1 flex flex-col justify-center max-w-xs mx-auto w-full">
                        <div className="flex items-center border-b-2 border-gray-200 py-2 mb-8">
                            <div className="flex items-center gap-2 cursor-pointer mr-4">
                                <span className="text-gray-900 font-medium text-lg">US +1</span>
                                <ChevronDown className="w-4 h-4 text-gray-500" />
                            </div>
                            <input
                                type="tel"
                                placeholder="Phone Number"
                                className="flex-1 text-lg text-gray-900 placeholder-gray-400 focus:outline-none bg-transparent"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                autoFocus
                            />
                        </div>

                        <button
                            onClick={handlePhoneSubmit}
                            disabled={!phoneNumber}
                            className="w-full bg-signal-blue text-white font-semibold py-3 rounded-full hover:bg-blue-600 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            Next <ArrowRight className="w-5 h-5" />
                        </button>
                        <p className="text-center text-gray-400 text-sm mt-6">
                            Signal will send an SMS message to verify your phone number.
                        </p>
                    </div>
                </>
            ) : (
                <>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">Check your SMS</h2>
                    <p className="text-gray-500 text-center mb-8">We sent a verification code to +1 {phoneNumber}</p>

                    <div className="flex-1 flex flex-col items-center max-w-xs mx-auto w-full">
                        <div className="flex gap-2 mb-8 justify-center">
                            {otp.map((data, index) => (
                                <input
                                    key={index}
                                    type="text"
                                    maxLength="1"
                                    className="w-10 h-12 border-b-2 border-gray-300 text-center text-xl font-bold text-gray-900 focus:border-signal-blue focus:outline-none transition-colors"
                                    value={data}
                                    onChange={(e) => handleOtpChange(e.target, index)}
                                    onFocus={(e) => e.target.select()}
                                />
                            ))}
                        </div>

                        <button
                            onClick={onNext}
                            disabled={otp.join('').length < 6}
                            className="w-full bg-signal-blue text-white font-semibold py-3 rounded-full hover:bg-blue-600 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Verify
                        </button>
                        <button onClick={() => setStep('phone')} className="mt-4 text-signal-blue text-sm font-medium">
                            Wrong number?
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
