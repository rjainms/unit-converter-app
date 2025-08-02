class UnitConverter {
    constructor() {
        this.units = this.initializeUnits();
        this.recentConversions = JSON.parse(localStorage.getItem('recentConversions') || '[]');
        this.initializeEventListeners();
        this.populateUnitDropdowns();
        this.updateRecentConversions();
    }

    initializeUnits() {
        return {
            length: {
                meters: { name: 'Meters', symbol: 'm', factor: 1 },
                kilometers: { name: 'Kilometers', symbol: 'km', factor: 1000 },
                centimeters: { name: 'Centimeters', symbol: 'cm', factor: 0.01 },
                millimeters: { name: 'Millimeters', symbol: 'mm', factor: 0.001 },
                inches: { name: 'Inches', symbol: 'in', factor: 0.0254 },
                feet: { name: 'Feet', symbol: 'ft', factor: 0.3048 },
                yards: { name: 'Yards', symbol: 'yd', factor: 0.9144 },
                miles: { name: 'Miles', symbol: 'mi', factor: 1609.344 },
                nauticalMiles: { name: 'Nautical Miles', symbol: 'nmi', factor: 1852 }
            },
            area: {
                squareMeters: { name: 'Square Meters', symbol: 'm²', factor: 1 },
                squareKilometers: { name: 'Square Kilometers', symbol: 'km²', factor: 1000000 },
                squareCentimeters: { name: 'Square Centimeters', symbol: 'cm²', factor: 0.0001 },
                squareInches: { name: 'Square Inches', symbol: 'in²', factor: 0.00064516 },
                squareFeet: { name: 'Square Feet', symbol: 'ft²', factor: 0.092903 },
                squareYards: { name: 'Square Yards', symbol: 'yd²', factor: 0.836127 },
                acres: { name: 'Acres', symbol: 'ac', factor: 4046.86 },
                hectares: { name: 'Hectares', symbol: 'ha', factor: 10000 }
            },
            volume: {
                cubicMeters: { name: 'Cubic Meters', symbol: 'm³', factor: 1 },
                liters: { name: 'Liters', symbol: 'L', factor: 0.001 },
                milliliters: { name: 'Milliliters', symbol: 'mL', factor: 0.000001 },
                cubicInches: { name: 'Cubic Inches', symbol: 'in³', factor: 0.000016387 },
                cubicFeet: { name: 'Cubic Feet', symbol: 'ft³', factor: 0.0283168 },
                gallons: { name: 'Gallons (US)', symbol: 'gal', factor: 0.00378541 },
                quarts: { name: 'Quarts (US)', symbol: 'qt', factor: 0.000946353 }
            },
            weight: {
                kilograms: { name: 'Kilograms', symbol: 'kg', factor: 1 },
                grams: { name: 'Grams', symbol: 'g', factor: 0.001 },
                milligrams: { name: 'Milligrams', symbol: 'mg', factor: 0.000001 },
                pounds: { name: 'Pounds', symbol: 'lb', factor: 0.453592 },
                ounces: { name: 'Ounces', symbol: 'oz', factor: 0.0283495 },
                tons: { name: 'Metric Tons', symbol: 't', factor: 1000 }
            },
            temperature: {
                celsius: { name: 'Celsius', symbol: '°C', factor: 1, offset: 0 },
                fahrenheit: { name: 'Fahrenheit', symbol: '°F', factor: 5/9, offset: -32 },
                kelvin: { name: 'Kelvin', symbol: 'K', factor: 1, offset: -273.15 }
            },
            energy: {
                joules: { name: 'Joules', symbol: 'J', factor: 1 },
                kilojoules: { name: 'Kilojoules', symbol: 'kJ', factor: 1000 },
                calories: { name: 'Calories', symbol: 'cal', factor: 4.184 },
                kilocalories: { name: 'Kilocalories', symbol: 'kcal', factor: 4184 },
                wattHours: { name: 'Watt-hours', symbol: 'Wh', factor: 3600 },
                kilowattHours: { name: 'Kilowatt-hours', symbol: 'kWh', factor: 3600000 },
                electronVolts: { name: 'Electron Volts', symbol: 'eV', factor: 1.602176634e-19 }
            },
            power: {
                watts: { name: 'Watts', symbol: 'W', factor: 1 },
                kilowatts: { name: 'Kilowatts', symbol: 'kW', factor: 1000 },
                megawatts: { name: 'Megawatts', symbol: 'MW', factor: 1000000 },
                horsepower: { name: 'Horsepower', symbol: 'hp', factor: 745.7 }
            },
            data: {
                bytes: { name: 'Bytes', symbol: 'B', factor: 1 },
                kilobytes: { name: 'Kilobytes', symbol: 'KB', factor: 1024 },
                megabytes: { name: 'Megabytes', symbol: 'MB', factor: 1048576 },
                gigabytes: { name: 'Gigabytes', symbol: 'GB', factor: 1073741824 },
                terabytes: { name: 'Terabytes', symbol: 'TB', factor: 1099511627776 }
            },
            time: {
                seconds: { name: 'Seconds', symbol: 's', factor: 1 },
                minutes: { name: 'Minutes', symbol: 'min', factor: 60 },
                hours: { name: 'Hours', symbol: 'h', factor: 3600 },
                days: { name: 'Days', symbol: 'd', factor: 86400 },
                weeks: { name: 'Weeks', symbol: 'wk', factor: 604800 },
                months: { name: 'Months', symbol: 'mo', factor: 2592000 },
                years: { name: 'Years', symbol: 'yr', factor: 31536000 }
            },
            numbers: {
                ones: { name: 'Ones', symbol: '', factor: 1 },
                thousands: { name: 'Thousands', symbol: 'K', factor: 1000 },
                millions: { name: 'Millions', symbol: 'M', factor: 1000000 },
                billions: { name: 'Billions', symbol: 'B', factor: 1000000000 },
                trillions: { name: 'Trillions', symbol: 'T', factor: 1000000000000 },
                lacs: { name: 'Lacs', symbol: 'Lac', factor: 100000 },
                crores: { name: 'Crores', symbol: 'Cr', factor: 10000000 }
            }
        };
    }

    initializeEventListeners() {
        document.getElementById('convertBtn').addEventListener('click', () => this.performConversion());
        document.getElementById('swapUnits').addEventListener('click', () => this.swapUnits());
        document.getElementById('copyResult').addEventListener('click', () => this.copyResult());
        document.getElementById('inputValue').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.performConversion();
        });

        // Category buttons
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.selectCategory(e.target.closest('.category-btn').dataset.category);
            });
        });

        // Auto-detect unit on input
        document.getElementById('inputValue').addEventListener('input', (e) => {
            this.autoDetectUnit(e.target.value);
        });
    }

    populateUnitDropdowns() {
        const fromUnitSelect = document.getElementById('fromUnit');
        const toUnitSelect = document.getElementById('toUnit');
        
        // Clear existing options
        fromUnitSelect.innerHTML = '<option value="">Auto-detect or select...</option>';
        toUnitSelect.innerHTML = '<option value="">Select target unit...</option>';

        // Add all units grouped by category
        Object.entries(this.units).forEach(([category, categoryUnits]) => {
            const categoryOptgroup = document.createElement('optgroup');
            categoryOptgroup.label = this.capitalizeFirst(category);
            
            Object.entries(categoryUnits).forEach(([unitKey, unit]) => {
                const option = document.createElement('option');
                option.value = unitKey;
                option.textContent = `${unit.name} (${unit.symbol})`;
                categoryOptgroup.appendChild(option);
            });
            
            fromUnitSelect.appendChild(categoryOptgroup.cloneNode(true));
            toUnitSelect.appendChild(categoryOptgroup);
        });
    }

    parseValue(input) {
        // Remove extra spaces and convert to lowercase
        input = input.trim().toLowerCase();
        
        // Handle number words and abbreviations
        const numberWords = {
            'zero': 0, 'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5,
            'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10,
            'hundred': 100, 'thousand': 1000, 'million': 1000000, 'billion': 1000000000,
            'trillion': 1000000000000, 'lac': 100000, 'lakh': 100000, 'lacs': 100000,
            'lakhs': 100000, 'crore': 10000000, 'crores': 10000000
        };

        // Extract numeric value and unit
        let numericValue = 0;
        let unit = '';
        let detectedUnit = '';

        // Try to match common patterns
        const patterns = [
            // Number with unit (e.g., "1.5 million joules", "1000 cm")
            /^([\d.,]+)\s*(million|billion|trillion|thousand|lac|lakh|lacs|lakhs|crore|crores)?\s*([a-zA-Z°²³]+)/,
            // Word numbers with unit (e.g., "one million joules")
            /^(one|two|three|four|five|six|seven|eight|nine|ten|hundred|thousand|million|billion|trillion|lac|lakh|crore)\s*([a-zA-Z°²³]+)/,
            // Just number (e.g., "1500000")
            /^([\d.,]+)$/,
            // Number with multiplier (e.g., "1.5M", "2.3B")
            /^([\d.,]+)([KMBT])/
        ];

        for (const pattern of patterns) {
            const match = input.match(pattern);
            if (match) {
                if (match[1]) {
                    // Handle numeric value
                    let numStr = match[1].replace(/,/g, '');
                    if (numberWords[numStr]) {
                        numericValue = numberWords[numStr];
                    } else {
                        numericValue = parseFloat(numStr);
                    }

                    // Handle multipliers
                    if (match[2] && ['K', 'M', 'B', 'T'].includes(match[2])) {
                        const multipliers = { 'K': 1000, 'M': 1000000, 'B': 1000000000, 'T': 1000000000000 };
                        numericValue *= multipliers[match[2]];
                    } else if (match[2] && numberWords[match[2]]) {
                        numericValue *= numberWords[match[2]];
                    }

                    // Handle unit
                    if (match[3]) {
                        unit = match[3];
                    }
                }
                break;
            }
        }

        // If no unit found, try to extract from the full input
        if (!unit) {
            const unitMatch = input.match(/[a-zA-Z°²³]+$/);
            if (unitMatch) {
                unit = unitMatch[0];
            }
        }

        return { value: numericValue, unit: unit, originalInput: input };
    }

    autoDetectUnit(input) {
        if (!input.trim()) return;

        const parsed = this.parseValue(input);
        if (parsed.unit) {
            const detectedUnit = this.findUnitBySymbol(parsed.unit);
            if (detectedUnit) {
                document.getElementById('fromUnit').value = detectedUnit;
            }
        }
    }

    findUnitBySymbol(symbol) {
        for (const [category, units] of Object.entries(this.units)) {
            for (const [unitKey, unit] of Object.entries(units)) {
                if (unit.symbol.toLowerCase() === symbol.toLowerCase() || 
                    unit.name.toLowerCase().includes(symbol.toLowerCase())) {
                    return unitKey;
                }
            }
        }
        return null;
    }

    performConversion() {
        const inputValue = document.getElementById('inputValue').value;
        const fromUnit = document.getElementById('fromUnit').value;
        const toUnit = document.getElementById('toUnit').value;

        if (!inputValue.trim()) {
            this.showError('Please enter a value to convert');
            return;
        }

        if (!toUnit) {
            this.showError('Please select a target unit');
            return;
        }

        const parsed = this.parseValue(inputValue);
        if (parsed.value === 0 && !parsed.unit) {
            this.showError('Could not parse the input value');
            return;
        }

        // Auto-detect unit if not selected
        let actualFromUnit = fromUnit;
        if (!actualFromUnit && parsed.unit) {
            actualFromUnit = this.findUnitBySymbol(parsed.unit);
            if (actualFromUnit) {
                document.getElementById('fromUnit').value = actualFromUnit;
            }
        }

        if (!actualFromUnit) {
            this.showError('Could not detect the source unit. Please select it manually.');
            return;
        }

        try {
            const result = this.convert(parsed.value, actualFromUnit, toUnit);
            this.displayResult(result, parsed, actualFromUnit, toUnit);
            this.addToRecentConversions(parsed, result, actualFromUnit, toUnit);
        } catch (error) {
            this.showError(error.message);
        }
    }

    convert(value, fromUnit, toUnit) {
        const fromUnitData = this.getUnitData(fromUnit);
        const toUnitData = this.getUnitData(toUnit);

        if (!fromUnitData || !toUnitData) {
            throw new Error('Invalid unit selection');
        }

        // Check if units are compatible
        if (fromUnitData.category !== toUnitData.category) {
            throw new Error(`Cannot convert between ${fromUnitData.name} and ${toUnitData.name}`);
        }

        let baseValue;

        // Handle temperature conversions specially
        if (fromUnitData.category === 'temperature') {
            baseValue = (value - fromUnitData.offset) / fromUnitData.factor;
        } else {
            baseValue = value * fromUnitData.factor;
        }

        let resultValue;

        // Handle temperature conversions specially
        if (toUnitData.category === 'temperature') {
            resultValue = baseValue * toUnitData.factor + toUnitData.offset;
        } else {
            resultValue = baseValue / toUnitData.factor;
        }

        return {
            value: resultValue,
            unit: toUnitData,
            originalValue: value,
            originalUnit: fromUnitData
        };
    }

    getUnitData(unitKey) {
        for (const [category, units] of Object.entries(this.units)) {
            if (units[unitKey]) {
                return { ...units[unitKey], category, key: unitKey };
            }
        }
        return null;
    }

    displayResult(result, parsed, fromUnit, toUnit) {
        const resultSection = document.getElementById('resultSection');
        const resultValue = document.getElementById('resultValue');
        const resultUnit = document.getElementById('resultUnit');
        const originalValue = document.getElementById('originalValue');
        const originalUnit = document.getElementById('originalUnit');
        const conversionFactor = document.getElementById('conversionFactor');

        // Format the result value
        const formattedValue = this.formatNumber(result.value);
        
        resultValue.textContent = formattedValue;
        resultUnit.textContent = result.unit.symbol;
        originalValue.textContent = `${parsed.value} ${result.originalUnit.symbol}`;
        originalUnit.textContent = '';
        
        const factor = result.value / parsed.value;
        conversionFactor.textContent = `Conversion factor: ${factor.toFixed(6)}`;

        // Show alternative formats
        this.showAlternativeFormats(result.value, result.unit);

        resultSection.style.display = 'block';
        resultSection.classList.add('success-animation');
        setTimeout(() => resultSection.classList.remove('success-animation'), 600);
    }

    formatNumber(num) {
        if (Math.abs(num) >= 1e12) {
            return (num / 1e12).toFixed(2) + 'T';
        } else if (Math.abs(num) >= 1e9) {
            return (num / 1e9).toFixed(2) + 'B';
        } else if (Math.abs(num) >= 1e6) {
            return (num / 1e6).toFixed(2) + 'M';
        } else if (Math.abs(num) >= 1e3) {
            return (num / 1e3).toFixed(2) + 'K';
        } else if (Math.abs(num) < 0.01 && num !== 0) {
            return num.toExponential(2);
        } else {
            return num.toFixed(6).replace(/\.?0+$/, '');
        }
    }

    showAlternativeFormats(value, unit) {
        const formatButtons = document.getElementById('formatButtons');
        formatButtons.innerHTML = '';

        const formats = [
            { name: 'Scientific', format: (v) => v.toExponential(2) },
            { name: 'Full Precision', format: (v) => v.toString() },
            { name: 'Rounded', format: (v) => Math.round(v).toString() },
            { name: '2 Decimal', format: (v) => v.toFixed(2) },
            { name: '4 Decimal', format: (v) => v.toFixed(4) }
        ];

        formats.forEach(format => {
            const button = document.createElement('button');
            button.className = 'format-btn';
            button.textContent = `${format.name}: ${format.format(value)} ${unit.symbol}`;
            button.onclick = () => {
                document.getElementById('resultValue').textContent = format.format(value);
            };
            formatButtons.appendChild(button);
        });
    }

    swapUnits() {
        const fromUnit = document.getElementById('fromUnit');
        const toUnit = document.getElementById('toUnit');
        const inputValue = document.getElementById('inputValue');
        
        if (fromUnit.value && toUnit.value) {
            const temp = fromUnit.value;
            fromUnit.value = toUnit.value;
            toUnit.value = temp;
            
            // If there's a result, perform the reverse conversion
            if (document.getElementById('resultSection').style.display !== 'none') {
                const resultValue = document.getElementById('resultValue').textContent;
                const resultUnit = document.getElementById('resultUnit').textContent;
                inputValue.value = `${resultValue} ${resultUnit}`;
                this.performConversion();
            }
        }
    }

    copyResult() {
        const resultValue = document.getElementById('resultValue').textContent;
        const resultUnit = document.getElementById('resultUnit').textContent;
        const textToCopy = `${resultValue} ${resultUnit}`;
        
        navigator.clipboard.writeText(textToCopy).then(() => {
            const copyBtn = document.getElementById('copyResult');
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="fas fa-check"></i>';
            copyBtn.style.background = '#28a745';
            copyBtn.style.color = 'white';
            
            setTimeout(() => {
                copyBtn.innerHTML = originalText;
                copyBtn.style.background = '';
                copyBtn.style.color = '';
            }, 2000);
        });
    }

    selectCategory(category) {
        const fromUnit = document.getElementById('fromUnit');
        const toUnit = document.getElementById('toUnit');
        
        // Clear current selections
        fromUnit.value = '';
        toUnit.value = '';
        
        // Focus on the input
        document.getElementById('inputValue').focus();
        
        // Show a helpful message
        this.showMessage(`Selected ${this.capitalizeFirst(category)} category. Enter a value and select units.`);
    }

    addToRecentConversions(parsed, result, fromUnit, toUnit) {
        const conversion = {
            from: `${parsed.value} ${result.originalUnit.symbol}`,
            to: `${this.formatNumber(result.value)} ${result.unit.symbol}`,
            timestamp: new Date().toLocaleString()
        };

        // Remove if already exists
        this.recentConversions = this.recentConversions.filter(c => 
            c.from !== conversion.from || c.to !== conversion.to
        );

        // Add to beginning
        this.recentConversions.unshift(conversion);

        // Keep only last 10
        if (this.recentConversions.length > 10) {
            this.recentConversions = this.recentConversions.slice(0, 10);
        }

        localStorage.setItem('recentConversions', JSON.stringify(this.recentConversions));
        this.updateRecentConversions();
    }

    updateRecentConversions() {
        const recentList = document.getElementById('recentList');
        recentList.innerHTML = '';

        if (this.recentConversions.length === 0) {
            recentList.innerHTML = '<p style="color: #6c757d; text-align: center;">No recent conversions</p>';
            return;
        }

        this.recentConversions.forEach(conversion => {
            const item = document.createElement('div');
            item.className = 'recent-item';
            item.innerHTML = `
                <div class="conversion-text">${conversion.from} → ${conversion.to}</div>
                <div class="timestamp">${conversion.timestamp}</div>
            `;
            item.onclick = () => {
                // Fill the form with this conversion
                document.getElementById('inputValue').value = conversion.from;
                this.performConversion();
            };
            recentList.appendChild(item);
        });
    }

    showError(message) {
        const input = document.getElementById('inputValue');
        input.classList.add('error');
        
        // Remove existing error message
        const existingError = document.querySelector('.error-message');
        if (existingError) existingError.remove();
        
        // Add new error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.innerHTML = `<i class="fas fa-exclamation-triangle"></i> ${message}`;
        input.parentNode.appendChild(errorDiv);
        
        setTimeout(() => {
            input.classList.remove('error');
            errorDiv.remove();
        }, 5000);
    }

    showMessage(message) {
        // Create a temporary message
        const messageDiv = document.createElement('div');
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #667eea;
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        messageDiv.textContent = message;
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => messageDiv.remove(), 300);
        }, 3000);
    }

    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize the converter when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new UnitConverter();
}); 