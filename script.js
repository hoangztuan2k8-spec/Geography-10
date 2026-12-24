// ============================================================
        // 1. DỮ LIỆU CHÍNH XÁC 40 CÂU HỎI
        // ============================================================
        const QUESTIONS = [
            { id: 1, text: "Năm 2024, tại bang Arizona (Hoa Kỳ), nhiệt độ trung bình tháng cao nhất là 29,2°C, thấp nhất là 5,6°C. Biên độ nhiệt độ năm là bao nhiêu °C? (Làm tròn đến một chữ số thập phân.)", source: "NOAA, nClimDiv, 2024.", answer: "23,6", formula: "29,2 - 5,6 = 23,6°C" },
            { id: 2, text: "Năm 2024, tại bang California (Hoa Kỳ), nhiệt độ trung bình tháng cao nhất là 27,5°C, thấp nhất là 7,6°C. Biên độ nhiệt độ năm là bao nhiêu °C? (Làm tròn đến một chữ số thập phân.)", source: "NOAA, nClimDiv, 2024.", answer: "19,9", formula: "27,5 - 7,6 = 19,9°C" },
            { id: 3, text: "Năm 2024, tại bang Florida (Hoa Kỳ), nhiệt độ trung bình tháng cao nhất là 29,0°C, thấp nhất là 14,8°C. Biên độ nhiệt độ năm là bao nhiêu °C? (Làm tròn đến một chữ số thập phân.)", source: "NOAA, nClimDiv, 2024.", answer: "14,2", formula: "29,0 - 14,8 = 14,2°C" },
            { id: 4, text: "Năm 2024, tại bang New York (Hoa Kỳ), nhiệt độ trung bình tháng cao nhất là 21,8°C, thấp nhất là -3,0°C. Biên độ nhiệt độ năm là bao nhiêu °C? (Làm tròn đến một chữ số thập phân.)", source: "NOAA, nClimDiv, 2024.", answer: "24,8", formula: "21,8 - (-3,0) = 24,8°C" },
            { id: 5, text: "Năm 2024, lượng mưa các tháng 1, 2, 3 tại bang Arizona (Hoa Kỳ) lần lượt là 34,8; 43,9; 40,9 mm. Tổng lượng mưa của ba tháng trên là bao nhiêu mm? (Làm tròn đến hàng đơn vị.)", source: "NOAA, nClimDiv, 2024.", answer: "120", formula: "34,8 + 43,9 + 40,9 = 119,6 ≈ 120 mm" },
            { id: 6, text: "Năm 2024, lượng mưa các tháng 1, 2, 3 tại bang California (Hoa Kỳ) lần lượt là 117,6; 168,1; 106,9 mm. Tổng lượng mưa của ba tháng trên là bao nhiêu mm? (Làm tròn đến hàng đơn vị.)", source: "NOAA, nClimDiv, 2024.", answer: "393", formula: "117,6 + 168,1 + 106,9 = 392,6 ≈ 393 mm" },
            { id: 7, text: "Năm 2024, lượng mưa các tháng 6, 7, 8 tại bang Florida (Hoa Kỳ) lần lượt là 185,9; 175,3; 213,1 mm. Tổng lượng mưa của ba tháng trên là bao nhiêu mm? (Làm tròn đến hàng đơn vị.)", source: "NOAA, nClimDiv, 2024.", answer: "574", formula: "185,9 + 175,3 + 213,1 = 574,3 ≈ 574 mm" },
            { id: 8, text: "Năm 2024, lượng mưa các tháng 7, 8, 9 tại bang Texas (Hoa Kỳ) lần lượt là 99,3; 27,2; 69,9 mm. Tổng lượng mưa của ba tháng trên là bao nhiêu mm? (Làm tròn đến hàng đơn vị.)", source: "NOAA, nClimDiv, 2024.", answer: "196", formula: "99,3 + 27,2 + 69,9 = 196,4 ≈ 196 mm" },
            { id: 9, text: "Theo ước tính USGS công bố, nước ngầm ngọt chiếm 30,1% tổng nước ngọt; băng và tuyết vĩnh cửu chiếm 68,7%. Hai tỉ trọng chênh lệch bao nhiêu điểm phần trăm? (Làm tròn đến một chữ số thập phân.)", source: "USGS.", answer: "38,6", formula: "68,7 - 30,1 = 38,6 điểm %" },
            { id: 10, text: "Theo ước tính USGS công bố, nước hồ ngọt có 91 000 km³, nước sông có 2 120 km³. Thể tích nước hồ ngọt gấp bao nhiêu lần nước sông? (Làm tròn đến một chữ số thập phân.)", source: "USGS.", answer: "42,9", formula: "91000 / 2120 ≈ 42,92 ≈ 42,9 lần" },
            { id: 11, text: "Theo ước tính USGS công bố, nước trong đất có 16 500 km³, trong khí quyển có 12 900 km³. Hai thể tích chênh lệch bao nhiêu nghìn km³? (Làm tròn đến một chữ số thập phân.)", source: "USGS.", answer: "3,6", formula: "(16500 - 12900) / 1000 = 3,6 nghìn km³" },
            { id: 12, text: "Theo ước tính USGS công bố, nước ngầm ngọt có 10,53 triệu km³, nước ngầm mặn có 12,87 triệu km³. Nước ngầm ngọt chiếm bao nhiêu % tổng nước ngầm? (Làm tròn đến một chữ số thập phân.)", source: "USGS.", answer: "45,0", formula: "10,53 / (10,53 + 12,87) × 100% = 45,0%" },
            { id: 13, text: "Tháng 2/2023, nhiệt độ mặt biển tại hai vùng Niño 4 và Niño 1+2 ở Thái Bình Dương lần lượt là 27,58°C và 26,80°C. Chênh lệch nhiệt độ giữa hai vùng là bao nhiêu °C? (Làm tròn đến một chữ số thập phân.)", source: "NOAA CPC, SST.", answer: "0,8", formula: "27,58 - 26,80 = 0,78 ≈ 0,8°C" },
            { id: 14, text: "Tháng 5/2022, nhiệt độ mặt biển tại hai vùng Niño 4 và Niño 3 ở Thái Bình Dương lần lượt là 27,93°C và 26,30°C. Chênh lệch nhiệt độ giữa hai vùng là bao nhiêu °C? (Làm tròn đến một chữ số thập phân.)", source: "NOAA CPC, SST.", answer: "1,6", formula: "27,93 - 26,30 = 1,63 ≈ 1,6°C" },
            { id: 15, text: "Tháng 8/2021, nhiệt độ mặt biển tại hai vùng Niño 3.4 và Niño 1+2 ở Thái Bình Dương lần lượt là 26,62°C và 20,84°C. Chênh lệch nhiệt độ giữa hai vùng là bao nhiêu °C? (Làm tròn đến một chữ số thập phân.)", source: "NOAA CPC, SST.", answer: "5,8", formula: "26,62 - 20,84 = 5,78 ≈ 5,8°C" },
            { id: 16, text: "Nhiệt độ mặt biển vùng Niño 3 (Thái Bình Dương) trong các tháng 3, 4, 5 năm 2023 lần lượt là 27,52; 28,02; 28,11°C. Nhiệt độ trung bình của ba tháng trên là bao nhiêu °C? (Làm tròn đến một chữ số thập phân.)", source: "NOAA CPC, SST.", answer: "27,9", formula: "(27,52 + 28,02 + 28,11) / 3 = 83,65 / 3 ≈ 27,88 ≈ 27,9°C" },
            { id: 17, text: "Nhiệt độ mặt biển vùng Niño 3.4 (Thái Bình Dương) trong các tháng 8, 9, 10 năm 2022 lần lượt là 25,92; 25,83; 25,92°C. Nhiệt độ trung bình của ba tháng trên là bao nhiêu °C? (Làm tròn đến một chữ số thập phân.)", source: "NOAA CPC, SST.", answer: "25,9", formula: "(25,92 + 25,83 + 25,92) / 3 = 77,67 / 3 = 25,89 ≈ 25,9°C" },
            { id: 18, text: "Nhiệt độ mặt biển vùng Niño 4 (Thái Bình Dương) trong các tháng 1, 2, 3 năm 2021 lần lượt là 27,22; 27,23; 27,81°C. Nhiệt độ trung bình của ba tháng trên là bao nhiêu °C? (Làm tròn đến một chữ số thập phân.)", source: "NOAA CPC, SST.", answer: "27,4", formula: "(27,22 + 27,23 + 27,81) / 3 = 82,26 / 3 = 27,42 ≈ 27,4°C" },
            { id: 19, text: "Từ tháng 1 đến tháng 6/2023, nhiệt độ mặt biển vùng Niño 1+2 lần lượt là 24,27; 26,80; 28,12; 28,18; 26,63; 25,81°C. Có bao nhiêu tháng có nhiệt độ trên 26°C?", source: "NOAA CPC, SST.", answer: "4", formula: "Đếm các tháng > 26°C: tháng 2 (26,80), 3 (28,12), 4 (28,18), 5 (26,63) => 4 tháng." },
            { id: 20, text: "Từ tháng 1 đến tháng 6/2022, nhiệt độ mặt biển vùng Niño 3 lần lượt là 24,50; 25,32; 26,46; 26,68; 26,30; 26,02°C. Có bao nhiêu tháng có nhiệt độ trên 25°C?", source: "NOAA CPC, SST.", answer: "5", formula: "Đếm các tháng > 25°C: tháng 2, 3, 4, 5, 6 => 5 tháng." },
            { id: 21, text: "Từ tháng 1 đến tháng 6/2021, nhiệt độ mặt biển vùng Niño 3.4 lần lượt là 25,67; 25,87; 26,69; 27,24; 27,56; 27,67°C. Có bao nhiêu tháng có nhiệt độ trên 27°C?", source: "NOAA CPC, SST.", answer: "3", formula: "Đếm các tháng > 27°C: tháng 4 (27,24), 5 (27,56), 6 (27,67) => 3 tháng." },
            { id: 22, text: "Diện tích rừng của Bra-xin năm 2010 là 525,09 triệu ha, năm 2024 là 489,34 triệu ha. Năm 2024 bằng bao nhiêu % năm 2010? (Làm tròn đến một chữ số thập phân.)", source: "FAO–FAOSTAT / World Bank WDI.", answer: "93,2", formula: "(489,34 / 525,09) × 100% ≈ 93,19% ≈ 93,2%" },
            { id: 23, text: "Diện tích rừng của In-đô-nê-xi-a năm 2010 là 96,31 triệu ha, năm 2024 là 95,89 triệu ha. Năm 2024 bằng bao nhiêu % năm 2010? (Làm tròn đến một chữ số thập phân.)", source: "FAO–FAOSTAT / World Bank WDI.", answer: "99,6", formula: "(95,89 / 96,31) × 100% ≈ 99,56% ≈ 99,6%" },
            { id: 24, text: "Diện tích rừng của Pê-ru năm 2010 là 71,05 triệu ha, năm 2024 là 67,46 triệu ha. Năm 2024 bằng bao nhiêu % năm 2010? (Làm tròn đến một chữ số thập phân.)", source: "FAO–FAOSTAT / World Bank WDI.", answer: "94,9", formula: "(67,46 / 71,05) × 100% ≈ 94,947% ≈ 94,9%" },
            { id: 25, text: "Diện tích rừng của Trung Quốc năm 2005 là 188,81 triệu ha, năm 2024 là 225,54 triệu ha. Diện tích rừng tăng thêm bao nhiêu triệu ha? (Làm tròn đến một chữ số thập phân.)", source: "FAO–FAOSTAT / World Bank WDI.", answer: "36,7", formula: "225,54 - 188,81 = 36,73 ≈ 36,7 triệu ha" },
            { id: 26, text: "Diện tích rừng của Ấn Độ năm 2005 là 68,54 triệu ha, năm 2024 là 72,65 triệu ha. Diện tích rừng tăng thêm bao nhiêu triệu ha? (Làm tròn đến một chữ số thập phân.)", source: "FAO–FAOSTAT / World Bank WDI.", answer: "4,1", formula: "72,65 - 68,54 = 4,11 ≈ 4,1 triệu ha" },
            { id: 27, text: "Diện tích rừng của Pháp năm 2005 là 15,85 triệu ha, năm 2024 là 17,71 triệu ha. Diện tích rừng tăng thêm bao nhiêu triệu ha? (Làm tròn đến một chữ số thập phân.)", source: "FAO–FAOSTAT / World Bank WDI.", answer: "1,9", formula: "17,71 - 15,85 = 1,86 ≈ 1,9 triệu ha" },
            { id: 28, text: "Năm 2024, diện tích rừng của Phần Lan là 22,54 triệu ha, của Na Uy là 12,11 triệu ha. Diện tích rừng của Phần Lan chiếm bao nhiêu % tổng diện tích rừng của riêng hai nước? (Làm tròn đến một chữ số thập phân.)", source: "FAO–FAOSTAT / World Bank WDI.", answer: "65,1", formula: "22,54 / (22,54 + 12,11) × 100% = 22,54 / 34,65 × 100% ≈ 65,05% ≈ 65,1%" },
            { id: 29, text: "Năm 2024, diện tích rừng của Ma-lai-xi-a là 18,94 triệu ha, của Thái Lan là 19,79 triệu ha. Diện tích rừng của Ma-lai-xi-a chiếm bao nhiêu % tổng diện tích rừng của riêng hai nước? (Làm tròn đến một chữ số thập phân.)", source: "FAO–FAOSTAT / World Bank WDI.", answer: "48,9", formula: "18,94 / (18,94 + 19,79) × 100% = 18,94 / 38,73 × 100% ≈ 48,90% ≈ 48,9%" },
            { id: 30, text: "Năm 2024, diện tích rừng của Cô-lôm-bi-a là 59,59 triệu ha, của Ê-cu-a-đo là 12,34 triệu ha. Diện tích rừng của Cô-lôm-bi-a chiếm bao nhiêu % tổng diện tích rừng của riêng hai nước? (Làm tròn đến một chữ số thập phân.)", source: "FAO–FAOSTAT / World Bank WDI.", answer: "82,8", formula: "59,59 / (59,59 + 12,34) × 100% = 59,59 / 71,93 × 100% ≈ 82,84% ≈ 82,8%" },
            { id: 31, text: "Trong mô hình gió phơn giả định, không khí đi từ chân sườn đón gió cao 200 m, nhiệt độ 26°C, qua đỉnh núi rồi xuống chân sườn khuất gió cao 500 m, nhiệt độ 32,6°C. Nhiệt độ giảm 0,6°C/100 m khi lên và tăng 1°C/100 m khi xuống. Đỉnh núi cao bao nhiêu mét? (Làm tròn đến hàng đơn vị.)", source: "SGK Địa lí 10 KNTT, Bài 9.", answer: "2600", formula: "Gọi H là độ cao đỉnh núi (m). Ta có: 26 - 0,6×(H-200)/100 + 1×(H-500)/100 = 32,6 <=> 0,4×H/100 - 3,8 = 6,6 <=> 0,004H = 10,4 => H = 2600 m" },
            { id: 32, text: "Trong mô hình gió phơn giả định, đỉnh núi cao 3 000 m; chân đón gió cao 200 m; chân khuất gió cao 600 m có nhiệt độ 31,2°C. Không khí giảm 0,6°C/100 m khi lên và tăng 1°C/100 m khi xuống. Nhiệt độ ban đầu tại chân đón gió là bao nhiêu °C? (Làm tròn đến một chữ số thập phân.)", source: "SGK Địa lí 10 KNTT, Bài 9.", answer: "24,0", formula: "Nhiệt độ đỉnh = 31,2 - 1×(3000-600)/100 = 31,2 - 24 = 7,2°C. Nhiệt độ chân đón gió = 7,2 + 0,6×(3000-200)/100 = 7,2 + 16,8 = 24,0°C" },
            { id: 33, text: "Năm 2024, tại bang California (Hoa Kỳ), tổng 12 trị số nhiệt độ trung bình tháng là 189,5°C; tổng của 10 tháng ngoài tháng 7 và tháng 8 là 137,5°C. Tháng 7 cao hơn tháng 8 là 3,0°C. Nhiệt độ trung bình tháng 8 là bao nhiêu °C? (Làm tròn đến một chữ số thập phân.)", source: "NOAA, nClimDiv, 2024.", answer: "24,5", formula: "Tổng T7 + T8 = 189,5 - 137,5 = 52,0°C. T8 = (52,0 - 3,0) / 2 = 24,5°C" },
            { id: 34, text: "Năm 2024, bang California (Hoa Kỳ) có tổng lượng mưa năm là 662,5 mm. Tổng lượng mưa của 10 tháng ngoài tháng 1 và tháng 2 là 376,8 mm; tháng 2 nhiều hơn tháng 1 là 50,5 mm. Lượng mưa tháng 2 là bao nhiêu mm? (Làm tròn đến hàng đơn vị.)", source: "NOAA, nClimDiv, 2024.", answer: "168", formula: "Tổng T1 + T2 = 662,5 - 376,8 = 285,7 mm. T2 = (285,7 + 50,5) / 2 = 168,1 ≈ 168 mm" },
            { id: 35, text: "Theo ước tính USGS công bố, tổng thể tích nước trong băng, tuyết vĩnh cửu và nước ngầm ngọt là 34 594 nghìn km³. Thể tích nước trong băng, tuyết vĩnh cửu nhiều hơn nước ngầm ngọt 13 534 nghìn km³. Nước ngầm ngọt có thể tích bao nhiêu triệu km³? (Làm tròn đến một chữ số thập phân.)", source: "USGS.", answer: "10,5", formula: "Nước ngầm ngọt = (34594 - 13534) / 2 = 10530 nghìn km³ = 10,53 ≈ 10,5 triệu km³" },
            { id: 36, text: "Theo ước tính USGS công bố, nước hồ ngọt và hồ mặn có tổng thể tích 176 400 km³; nước hồ ngọt nhiều hơn hồ mặn 5 600 km³. Nước ngầm ngọt có 10,53 triệu km³. Thể tích nước hồ ngọt bằng bao nhiêu ‰ thể tích nước ngầm ngọt? (Làm tròn đến một chữ số thập phân.)", source: "USGS.", answer: "8,6", formula: "Hồ ngọt = (176400 + 5600)/2 = 91000 km³ = 0,091 triệu km³. Tỉ lệ = (0,091 / 10,53) × 1000 ≈ 8,64 ≈ 8,6‰" },
            { id: 37, text: "Diện tích rừng của Trung Quốc và Bra-xin lần lượt là 188,81 và 542,90 triệu ha năm 2005; 225,54 và 489,34 triệu ha năm 2024. Trong tổng diện tích rừng của riêng hai nước, tỉ trọng của Trung Quốc tăng bao nhiêu điểm phần trăm? (Làm tròn đến một chữ số thập phân.)", source: "FAO–FAOSTAT / World Bank WDI.", answer: "5,7", formula: "Năm 2005: 188,81/(188,81+542,90)×100% ≈ 25,80%. Năm 2024: 225,54/(225,54+489,34)×100% ≈ 31,55%. Mức tăng = 31,55 - 25,80 = 5,75 ≈ 5,7 điểm %" },
            { id: 38, text: "Diện tích rừng của Ma-lai-xi-a và Thái Lan lần lượt là 19,69 và 20,17 triệu ha năm 2000; 18,94 và 19,79 triệu ha năm 2024. Trong tổng diện tích rừng của riêng hai nước, tỉ trọng của Ma-lai-xi-a giảm bao nhiêu điểm phần trăm? (Làm tròn đến một chữ số thập phân.)", source: "FAO–FAOSTAT / World Bank WDI.", answer: "0,5", formula: "Năm 2000: 19,69/(19,69+20,17)×100% ≈ 49,40%. Năm 2024: 18,94/(18,94+19,79)×100% ≈ 48,90%. Mức giảm = 49,40 - 48,90 = 0,5 điểm %" },
            { id: 39, text: "Tháng 9/2023, tổng ba trị số nhiệt độ mặt biển của các vùng Niño 1+2, Niño 3 và Niño 4 là 80,25°C. Niño 1+2 có nhiệt độ 23,40°C; Niño 4 cao hơn Niño 3 là 2,69°C. Nhiệt độ mặt biển vùng Niño 3 là bao nhiêu °C? (Làm tròn đến một chữ số thập phân.)", source: "NOAA CPC, SST.", answer: "27,1", formula: "Tổng Niño 3 + Niño 4 = 80,25 - 23,40 = 56,85°C. Niño 3 = (56,85 - 2,69)/2 = 27,08 ≈ 27,1°C" },
            { id: 40, text: "Nhiệt độ mặt biển vùng Niño 1+2 từ tháng 1 đến tháng 12/2022 lần lượt là 23,82; 24,66; 25,95; 24,31; 23,20; 21,77; 20,67; 20,29; 19,46; 19,06; 20,27; 22,54°C. Số tháng có nhiệt độ cao hơn trung bình của 12 tháng chiếm bao nhiêu % tổng số tháng trong năm? (Làm tròn đến một chữ số thập phân.)", source: "NOAA CPC, SST.", answer: "50,0", formula: "TB 12 tháng = 266,00 / 12 ≈ 22,17°C. Có 6 tháng > 22,17°C (tháng 1, 2, 3, 4, 5, 12). Tỉ lệ = 6/12 × 100% = 50,0%" }
        ];

        // ============================================================
        // 2. QUẢN LÝ TRẠNG THÁI (STATE)
        // ============================================================
        let userState = {};
        let currentFilter = 'all';

        function initState() {
            userState = {};
            QUESTIONS.forEach(q => {
                userState[q.id] = { input: '', status: 'idle', showHint: false };
            });
            try {
                const saved = JSON.parse(localStorage.getItem('dia-li-10-bo-1-progress') || 'null');
                if (saved && typeof saved === 'object') {
                    QUESTIONS.forEach(q => {
                        const item = saved[q.id];
                        if (item && typeof item.input === 'string' && ['idle','correct','wrong'].includes(item.status)) {
                            userState[q.id] = { input: item.input, status: item.status, showHint: !!item.showHint };
                        }
                    });
                }
            } catch (e) { /* Bỏ qua dữ liệu lưu bị lỗi */ }
        }

        function saveProgress() {
            try { localStorage.setItem('dia-li-10-bo-1-progress', JSON.stringify(userState)); }
            catch (e) { /* Trình duyệt có thể chặn lưu trữ */ }
        }

        // Escape HTML an toàn
        function escapeHtml(str) {
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;');
        }

        // Chuẩn hóa & so sánh đáp án thông minh
        function isAnswerCorrect(expected, userInput) {
            const cleanUser = String(userInput).replace(/\s+/g, '').replace(/,/g, '.');
            const cleanExp = String(expected).replace(/\s+/g, '').replace(/,/g, '.');
            if (cleanUser === '') return false;
            if (cleanUser === cleanExp) return true;

            const numUser = Number(cleanUser);
            const numExp = Number(cleanExp);
            if (!Number.isNaN(numUser) && !Number.isNaN(numExp)) {
                return Math.abs(numUser - numExp) < 1e-9;
            }
            return false;
        }

        // Lấy danh sách câu theo bộ lọc
        function getFilteredQuestions() {
            let result = QUESTIONS;
            if (currentFilter === 'idle') result = result.filter(q => userState[q.id].status === 'idle');
            else if (currentFilter === 'correct') result = result.filter(q => userState[q.id].status === 'correct');
            else if (currentFilter === 'wrong') result = result.filter(q => userState[q.id].status === 'wrong');
            else if (currentFilter === 'advanced') result = result.filter(q => q.id >= 31);
            const keyword = (document.getElementById('question-search')?.value || '').trim().toLocaleLowerCase('vi');
            if (keyword) result = result.filter(q => (`Câu ${q.id} ` + q.text + ' ' + q.source).toLocaleLowerCase('vi').includes(keyword));
            return result;
        }

        // ============================================================
        // 3. CẬP NHẬT THỐNG KÊ & ĐIỀU HƯỚNG
        // ============================================================
        function updateStats() {
            let answered = 0, correct = 0, wrong = 0;
            QUESTIONS.forEach(q => {
                const st = userState[q.id].status;
                if (st === 'correct') { answered++; correct++; }
                else if (st === 'wrong') { answered++; wrong++; }
            });

            const total = QUESTIONS.length;
            const idle = total - answered;
            const percent = Math.round((answered / total) * 100);
            const correctPct = (correct / total) * 100;
            const wrongPct = (wrong / total) * 100;
            const score = ((correct / total) * 10).toFixed(1).replace('.', ',');

            document.getElementById('stat-answered').textContent = answered;
            document.getElementById('stat-correct').textContent = correct;
            document.getElementById('stat-wrong').textContent = wrong;
            document.getElementById('stat-score').textContent = score;
            document.getElementById('stat-percent').textContent = percent + '%';

            document.getElementById('bar-correct').style.width = correctPct + '%';
            document.getElementById('bar-wrong').style.width = wrongPct + '%';

            document.getElementById('count-idle').textContent = idle;
            document.getElementById('count-correct').textContent = correct;
            document.getElementById('count-wrong').textContent = wrong;
        }

        function renderNavGrid() {
            const navGrid = document.getElementById('nav-grid');
            navGrid.innerHTML = QUESTIONS.map(q => {
                const st = userState[q.id].status;
                let cls = 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200';
                if (st === 'correct') cls = 'bg-emerald-500 text-white border-emerald-600 hover:bg-emerald-600';
                else if (st === 'wrong') cls = 'bg-rose-500 text-white border-rose-600 hover:bg-rose-600';
                return `<button type="button" data-jump="${q.id}" class="h-9 rounded-lg border text-xs font-bold transition-colors ${cls}">${q.id}</button>`;
            }).join('');
        }

        function updateNavButton(id) {
            const btn = document.querySelector(`#nav-grid button[data-jump="${id}"]`);
            if (!btn) return;
            const st = userState[id].status;
            btn.className = 'h-9 rounded-lg border text-xs font-bold transition-colors ' + (
                st === 'correct' ? 'bg-emerald-500 text-white border-emerald-600 hover:bg-emerald-600' :
                st === 'wrong' ? 'bg-rose-500 text-white border-rose-600 hover:bg-rose-600' :
                'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200'
            );
        }

        // ============================================================
        // 4. TẠO HTML CHO TỪNG THẺ CÂU HỎI (CẬP NHẬT CỤC BỘ MƯỢT MÀ)
        // ============================================================
        function buildCardInnerHTML(q) {
            const st = userState[q.id];
            const isAdv = q.id >= 31;

            let badgeHTML = '';
            if (st.status === 'correct') {
                badgeHTML = '<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">✓ Đúng</span>';
            } else if (st.status === 'wrong') {
                badgeHTML = '<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200">✕ Sai</span>';
            }

            const inputCls = st.status === 'correct'
                ? 'border-emerald-400 bg-emerald-50 text-emerald-900 focus:ring-emerald-200'
                : st.status === 'wrong'
                ? 'border-rose-400 bg-rose-50 text-rose-900 focus:ring-rose-200'
                : 'border-slate-300 bg-white text-slate-900 focus:border-indigo-500 focus:ring-indigo-100';

            const showFormulaBox = st.status === 'wrong' || st.showHint;

            return `
                <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div class="flex items-center gap-2">
                        <span class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-extrabold bg-slate-900 text-white">Câu ${q.id}</span>
                        ${isAdv ? '<span class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">Nâng cao</span>' : ''}
                    </div>
                    <div>${badgeHTML}</div>
                </div>

                <p class="text-slate-800 text-sm sm:text-[15px] leading-relaxed font-medium">${escapeHtml(q.text)}</p>
                <p class="text-xs text-slate-400 mt-1.5 italic">Nguồn: ${escapeHtml(q.source)}</p>

                <div class="mt-4 flex flex-col sm:flex-row sm:items-center gap-2.5">
                    <input
                        type="text"
                        inputmode="decimal"
                        data-qid="${q.id}"
                        value="${escapeHtml(st.input)}"
                        placeholder="Nhập đáp án số..."
                        class="answer-input w-full sm:w-52 px-3.5 py-2.5 rounded-xl border text-sm font-semibold outline-none focus:ring-2 transition-all ${inputCls}"
                    />
                    <div class="flex flex-wrap items-center gap-2">
                        <button type="button" data-action="check" data-qid="${q.id}" class="px-4 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm">
                            Kiểm tra
                        </button>
                        <button type="button" data-action="toggle-hint" data-qid="${q.id}" class="px-3.5 py-2.5 rounded-xl text-sm font-semibold border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors">
                            ${st.showHint ? 'Ẩn công thức' : 'Xem công thức / Đáp án'}
                        </button>
                    </div>
                </div>

                ${showFormulaBox ? `
                    <div class="mt-4 p-3.5 rounded-xl border text-xs sm:text-sm fade-in ${st.status === 'wrong' ? 'bg-rose-50/80 border-rose-200 text-rose-900' : 'bg-indigo-50/70 border-indigo-200 text-indigo-950'}">
                        <div class="flex flex-wrap items-center gap-2 mb-1.5">
                            <span class="font-bold">Đáp án chính xác:</span>
                            <span class="inline-flex items-center px-2.5 py-0.5 rounded-md bg-white border ${st.status === 'wrong' ? 'border-rose-300 text-rose-700' : 'border-indigo-300 text-indigo-700'} font-extrabold">${escapeHtml(q.answer)}</span>
                        </div>
                        <div class="pt-1.5 border-t ${st.status === 'wrong' ? 'border-rose-200/70' : 'border-indigo-200/70'}">
                            <span class="font-bold">Công thức & Hướng dẫn giải:</span> ${escapeHtml(q.formula)}
                        </div>
                    </div>
                ` : ''}
            `;
        }

        function getCardBorderClass(id) {
            const st = userState[id].status;
            if (st === 'correct') return 'border-emerald-300 bg-emerald-50/20';
            if (st === 'wrong') return 'border-rose-300 bg-rose-50/20';
            return 'border-slate-200 bg-white';
        }

        function renderAllQuestions() {
            const container = document.getElementById('questions-container');
            const emptyState = document.getElementById('empty-state');
            const filtered = getFilteredQuestions();

            if (filtered.length === 0) {
                container.innerHTML = '';
                emptyState.classList.remove('hidden');
                return;
            }

            emptyState.classList.add('hidden');
            container.innerHTML = filtered.map(q => `
                <article id="question-${q.id}" class="question-card rounded-2xl border p-4 sm:p-5 shadow-sm transition-colors ${getCardBorderClass(q.id)}">
                    ${buildCardInnerHTML(q)}
                </article>
            `).join('');
        }

        // Chỉ cập nhật đúng 1 thẻ câu hỏi (giữ mượt, không vẽ lại cả danh sách)
        function updateSingleCard(id) {
            const q = QUESTIONS.find(item => item.id === id);
            const card = document.getElementById(`question-${id}`);
            if (!q || !card) return;
            card.className = `question-card rounded-2xl border p-4 sm:p-5 shadow-sm transition-colors ${getCardBorderClass(id)}`;
            card.innerHTML = buildCardInnerHTML(q);
        }

        function checkQuestion(id) {
            const q = QUESTIONS.find(item => item.id === id);
            if (!q) return;
            const ok = isAnswerCorrect(q.answer, userState[id].input);
            userState[id].status = ok ? 'correct' : 'wrong';
            if (!ok) userState[id].showHint = true;
            saveProgress();

            updateStats();
            updateNavButton(id);

            // Nếu đang lọc theo trạng thái mà câu vừa kiểm tra không còn khớp thì render lại danh sách
            if (currentFilter === 'idle' || currentFilter === 'correct' || currentFilter === 'wrong') {
                renderAllQuestions();
            } else {
                updateSingleCard(id);
            }
        }

        function toggleHint(id) {
            if (!userState[id]) return;
            userState[id].showHint = !userState[id].showHint;
            saveProgress();
            updateSingleCard(id);
        }

        function setFilter(filter) {
            currentFilter = filter;
            document.querySelectorAll('#filter-bar .filter-btn').forEach(btn => {
                const f = btn.dataset.filter;
                const active = f === filter;
                if (active) {
                    if (f === 'wrong') btn.className = 'filter-btn px-3.5 py-2 rounded-xl text-sm font-semibold transition-all bg-rose-600 text-white shadow-sm';
                    else if (f === 'correct') btn.className = 'filter-btn px-3.5 py-2 rounded-xl text-sm font-semibold transition-all bg-emerald-600 text-white shadow-sm';
                    else if (f === 'advanced') btn.className = 'filter-btn px-3.5 py-2 rounded-xl text-sm font-semibold transition-all bg-amber-600 text-white shadow-sm';
                    else btn.className = 'filter-btn px-3.5 py-2 rounded-xl text-sm font-semibold transition-all bg-slate-900 text-white shadow-sm';
                } else {
                    if (f === 'wrong') btn.className = 'filter-btn px-3.5 py-2 rounded-xl text-sm font-medium transition-all bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100';
                    else if (f === 'correct') btn.className = 'filter-btn px-3.5 py-2 rounded-xl text-sm font-medium transition-all bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100';
                    else if (f === 'advanced') btn.className = 'filter-btn px-3.5 py-2 rounded-xl text-sm font-medium transition-all bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100';
                    else btn.className = 'filter-btn px-3.5 py-2 rounded-xl text-sm font-medium transition-all bg-slate-100 text-slate-700 hover:bg-slate-200';
                }
            });
            renderAllQuestions();
        }

        // ============================================================
        // 5. GẮN SỰ KIỆN
        // ============================================================
        function bindEvents() {
            // Thu gọn / Mở rộng khu vực tổng hợp công thức
            const toggleBtn = document.getElementById('toggle-formulas-btn');
            const formulasContent = document.getElementById('formulas-content');
            const toggleText = document.getElementById('toggle-formulas-text');
            const toggleIcon = document.getElementById('toggle-formulas-icon');
            toggleBtn.addEventListener('click', () => {
                const hidden = formulasContent.classList.toggle('hidden');
                toggleText.textContent = hidden ? 'Mở rộng' : 'Thu gọn';
                toggleIcon.style.transform = hidden ? 'rotate(180deg)' : 'rotate(0deg)';
            });

            // Bộ lọc
            document.querySelectorAll('#filter-bar .filter-btn').forEach(btn => {
                btn.addEventListener('click', () => setFilter(btn.dataset.filter));
            });

            document.getElementById('question-search').addEventListener('input', renderAllQuestions);
            document.getElementById('btn-random').addEventListener('click', () => {
                const pool = QUESTIONS.filter(q => userState[q.id].status !== 'correct');
                const choices = pool.length ? pool : QUESTIONS;
                const chosen = choices[Math.floor(Math.random() * choices.length)];
                setFilter('all');
                const card = document.getElementById(`question-${chosen.id}`);
                if (card) {
                    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    const input = card.querySelector('.answer-input');
                    if (input) input.focus({ preventScroll: true });
                }
            });

            document.getElementById('btn-clear-filter').addEventListener('click', () => setFilter('all'));

            // Event delegation trên danh sách câu hỏi
            const container = document.getElementById('questions-container');
            container.addEventListener('input', (e) => {
                if (e.target.classList.contains('answer-input')) {
                    const id = Number(e.target.dataset.qid);
                    userState[id].input = e.target.value;
                    saveProgress();
                }
            });
            container.addEventListener('keydown', (e) => {
                if (e.target.classList.contains('answer-input') && e.key === 'Enter') {
                    e.preventDefault();
                    checkQuestion(Number(e.target.dataset.qid));
                }
            });
            container.addEventListener('click', (e) => {
                const btn = e.target.closest('button[data-action]');
                if (!btn) return;
                const id = Number(btn.dataset.qid);
                if (btn.dataset.action === 'check') checkQuestion(id);
                else if (btn.dataset.action === 'toggle-hint') toggleHint(id);
            });

            // Bảng điều hướng nhanh 1–40
            document.getElementById('nav-grid').addEventListener('click', (e) => {
                const btn = e.target.closest('button[data-jump]');
                if (!btn) return;
                const id = Number(btn.dataset.jump);
                if (currentFilter !== 'all' && !document.getElementById(`question-${id}`)) {
                    setFilter('all');
                }
                const target = document.getElementById(`question-${id}`);
                if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });

            // Hộp thoại Làm lại tất cả
            const modal = document.getElementById('reset-modal');
            document.getElementById('btn-reset-open').addEventListener('click', () => modal.classList.remove('hidden'));
            document.getElementById('modal-cancel').addEventListener('click', () => modal.classList.add('hidden'));
            document.getElementById('modal-confirm').addEventListener('click', () => {
                modal.classList.add('hidden');
                localStorage.removeItem('dia-li-10-bo-1-progress');
                initState();
                updateStats();
                renderNavGrid();
                setFilter('all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }


        // ============================================================
        // 6. PHÒNG LUYỆN TẬP THEO DẠNG - sinh đề mới với số liệu đổi
        // ============================================================
        const PRACTICE_SECTIONS = [
            { id: 'range', title: '1. Biên độ nhiệt năm', make: () => {
                const hi = randInt(25, 36) / 1, lo = randInt(3, 18) / 1;
                return practiceQ(`Nhiệt độ trung bình tháng cao nhất là ${fmt(hi)}°C, thấp nhất là ${fmt(lo)}°C. Tính biên độ nhiệt năm (°C).`, hi-lo, `${fmt(hi)} - ${fmt(lo)} = ${fmt(hi-lo)}°C`);
            }},
            { id: 'sumavg', title: '2. Tổng & trung bình cộng', make: () => {
                const a=randInt(18,95)/10, b=randInt(18,95)/10, c=randInt(18,95)/10;
                const total=a+b+c;
                return Math.random()<.5
                    ? practiceQ(`Lượng mưa ba tháng lần lượt là ${fmt(a)}, ${fmt(b)}, ${fmt(c)} mm. Tính tổng lượng mưa (làm tròn 1 chữ số thập phân).`, total, `${fmt(a)} + ${fmt(b)} + ${fmt(c)} = ${fmt(total)}`)
                    : practiceQ(`Nhiệt độ ba tháng lần lượt là ${fmt(a)}, ${fmt(b)}, ${fmt(c)}°C. Tính nhiệt độ trung bình (làm tròn 1 chữ số thập phân).`, total/3, `(${fmt(a)} + ${fmt(b)} + ${fmt(c)}) / 3 = ${fmt(total/3)}°C`);
            }},
            { id: 'compare', title: '3. Chênh lệch & gấp mấy lần', make: () => {
                const a=randInt(35,180), b=randInt(5,30);
                return Math.random()<.5
                    ? practiceQ(`Hai khu vực có lượng mưa lần lượt ${a} mm và ${b} mm. Chênh lệch là bao nhiêu mm?`, Math.abs(a-b), `${a} - ${b} = ${Math.abs(a-b)}`)
                    : practiceQ(`Thể tích nước hồ là ${a*100} km³, nước sông là ${b*100} km³. Hồ gấp mấy lần sông? (làm tròn 1 chữ số thập phân).`, (a/b), `${a*100} / ${b*100} = ${fmt(a/b)} lần`);
            }},
            { id: 'percent', title: '4. Tỉ trọng (%) & phần nghìn (‰)', make: () => {
                const a=randInt(20,80), b=randInt(20,80);
                return Math.random()<.5
                    ? practiceQ(`Một thành phần có giá trị ${a}, tổng là ${a+b}. Tính tỉ trọng thành phần đó (%), làm tròn 1 chữ số thập phân.`, a/(a+b)*100, `${a} / ${a+b} × 100 = ${fmt(a/(a+b)*100)}%`)
                    : practiceQ(`Đại lượng A là ${a*10}, đại lượng B là ${b*100}. A bằng bao nhiêu ‰ của B? (làm tròn 1 chữ số thập phân).`, (a*10)/(b*100)*1000, `(${a*10} / ${b*100}) × 1000 = ${fmt((a*10)/(b*100)*1000)}‰`);
            }},
            { id: 'growth', title: '5. Tốc độ tăng trưởng / mức thay đổi', make: () => {
                const before=randInt(40,160), after=randInt(40,190);
                return Math.random()<.5
                    ? practiceQ(`Giá trị năm trước là ${before}, năm sau là ${after}. Năm sau bằng bao nhiêu % năm trước? (làm tròn 1 chữ số thập phân).`, after/before*100, `(${after} / ${before}) × 100 = ${fmt(after/before*100)}%`)
                    : practiceQ(`Tỉ trọng năm trước là ${fmt(before/10)}%, năm sau là ${fmt(after/10)}%. Tỉ trọng tăng/giảm bao nhiêu điểm %?`, Math.abs(after-before)/10, `|${fmt(after/10)} - ${fmt(before/10)}| = ${fmt(Math.abs(after-before)/10)} điểm %`);
            }},
            { id: 'foehn', title: '6. Gió phơn (mô hình giả định)', make: () => {
                const base=randInt(18,30), up=randInt(800,1800), down=randInt(500,1300);
                const summit=base-0.6*up/100, final=summit+down/100;
                return Math.random()<.5
                    ? practiceQ(`Không khí ở chân sườn đón gió có nhiệt độ ${base}°C. Lên núi cao thêm ${up} m, nhiệt độ giảm 0,6°C/100 m. Nhiệt độ ở đỉnh là bao nhiêu °C?`, summit, `${base} - 0,6 × (${up}/100) = ${fmt(summit)}°C`)
                    : practiceQ(`Không khí ở chân sườn khuất gió có nhiệt độ ${fmt(summit)}°C. Khi xuống thấp ${down} m, nhiệt độ tăng 1°C/100 m. Nhiệt độ ở chân núi là bao nhiêu °C?`, final, `${fmt(summit)} + ${down}/100 = ${fmt(final)}°C`);
            }},
            { id: 'sumdiff', title: '7. Bài toán tổng – hiệu', make: () => {
                const small=randInt(12,55), diff=randInt(4,30), large=small+diff, sum=small+large;
                return Math.random()<.5
                    ? practiceQ(`Hai giá trị có tổng là ${sum}, hiệu là ${diff}. Tìm giá trị lớn.`, large, `(${sum} + ${diff}) / 2 = ${large}`)
                    : practiceQ(`Hai giá trị có tổng là ${sum}, hiệu là ${diff}. Tìm giá trị bé.`, small, `(${sum} - ${diff}) / 2 = ${small}`);
            }}
        ];
        let practiceCurrent = 'range';
        let practiceSet = {};

        function randInt(min,max) { return Math.floor(Math.random()*(max-min+1))+min; }
        function fmt(n) { return Number(n.toFixed(1)).toString().replace('.', ','); }
        function practiceQ(text, answer, solution) {
            return { text, answer: Number(answer.toFixed(1)), solution };
        }
        function makePracticeSet() {
            practiceSet = {};
            PRACTICE_SECTIONS.forEach(section => {
                practiceSet[section.id] = Array.from({length: 5}, () => section.make());
                practiceSet[section.id].sort(() => Math.random() - .5);
            });
            renderPractice();
        }
        function renderPracticeTabs() {
            document.getElementById('practice-sections').innerHTML = PRACTICE_SECTIONS.map(s =>
                `<button type="button" data-practice-section="${s.id}" class="px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${s.id===practiceCurrent?'bg-indigo-600 text-white border-indigo-600':'bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50'}">${s.title}</button>`
            ).join('');
        }
        function renderPractice() {
            renderPracticeTabs();
            const section = PRACTICE_SECTIONS.find(s=>s.id===practiceCurrent);
            document.getElementById('practice-section-title').textContent = section.title;
            document.getElementById('practice-count').textContent = '5 câu • Đề được xáo trộn';
            document.getElementById('practice-questions').innerHTML = (practiceSet[practiceCurrent]||[]).map((q,i)=>`
                <article class="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <span class="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-slate-800 text-white">Câu ${i+1}</span>
                        <span id="practice-status-${i}" class="text-xs font-semibold text-slate-500">Chưa xem kết quả</span>
                    </div>
                    <p class="text-sm leading-relaxed font-medium text-slate-800">${q.text}</p>
                    <div class="mt-3 flex flex-wrap gap-2">
                        <input id="practice-answer-${i}" type="text" inputmode="decimal" placeholder="Nhập đáp án..."
                            class="w-full sm:w-48 px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:ring-2 focus:ring-indigo-100">
                        <button type="button" data-practice-check="${i}" class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold">Xem kết quả</button>
                    </div>
                    <div id="practice-result-${i}" class="hidden mt-3 rounded-lg p-3 text-sm"></div>
                </article>`).join('');
        }
        function checkPractice(i) {
            const q=practiceSet[practiceCurrent][i];
            const raw=document.getElementById(`practice-answer-${i}`).value.trim().replace(',','.');
            const result=document.getElementById(`practice-result-${i}`);
            const status=document.getElementById(`practice-status-${i}`);
            const value=Number(raw);
            const ok=raw!=='' && Number.isFinite(value) && Math.abs(value-q.answer)<0.051;
            result.classList.remove('hidden');
            result.className=`mt-3 rounded-lg p-3 text-sm ${ok?'bg-emerald-50 border border-emerald-200 text-emerald-900':'bg-rose-50 border border-rose-200 text-rose-900'}`;
            result.innerHTML=`<div class="font-bold mb-1">${ok?'✓ Chính xác!':'Chưa chính xác.'} Đáp án: ${fmt(q.answer)}</div><div>${q.solution}</div>`;
            status.textContent=ok?'Đúng':'Sai';
            status.className=`text-xs font-bold ${ok?'text-emerald-700':'text-rose-700'}`;
        }
        function bindPracticeEvents() {
            document.getElementById('practice-sections').addEventListener('click',e=>{
                const btn=e.target.closest('[data-practice-section]');
                if(!btn)return;
                practiceCurrent=btn.dataset.practiceSection;
                renderPractice();
            });
            document.getElementById('practice-questions').addEventListener('click',e=>{
                const btn=e.target.closest('[data-practice-check]');
                if(btn)checkPractice(Number(btn.dataset.practiceCheck));
            });
            document.getElementById('practice-new-set').addEventListener('click',makePracticeSet);
        }

        // Khởi chạy ứng dụng
        initState();
        updateStats();
        renderNavGrid();
        renderAllQuestions();
        bindEvents();
        makePracticeSet();
        bindPracticeEvents();
