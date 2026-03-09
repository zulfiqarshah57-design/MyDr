const categories = [
    { id: 'cardiology', name: 'Cardiology', icon: '❤️' },
    { id: 'neurology', name: 'Neurology', icon: '🧠' },
    { id: 'orthopedic', name: 'Orthopedic', icon: '🦴' },
    { id: 'gynecology', name: 'Gynecology', icon: '👶' },
    { id: 'pediatrics', name: 'Pediatrics', icon: '🧸' },
    { id: 'general-physician', name: 'General Physician', icon: '👨‍⚕️' },
    { id: 'dermatology', name: 'Dermatology', icon: '✨' },
    { id: 'ent', name: 'ENT', icon: '👂' },
    { id: 'gastroenterology', name: 'Gastroenterology', icon: '🧪' },
    { id: 'urology', name: 'Urology', icon: '💧' },
    { id: 'psychiatry', name: 'Psychiatry', icon: '💭' },
    { id: 'ophthalmology', name: 'Ophthalmology', icon: '👁️' },
    { id: 'endocrinology', name: 'Endocrinology', icon: '🧬' },
    { id: 'pulmonology', name: 'Pulmonology', icon: '🫁' },
    { id: 'dental', name: 'Dental', icon: '🦷' }
];

const reviews = [
    { id: 1, name: 'Ahmed Khan', rating: 5, text: 'Very professional doctor and helpful consultation.', date: '2026-02-15' },
    { id: 2, name: 'Sara Ali', rating: 5, text: 'Highly recommended. The staff was very friendly.', date: '2026-02-10' },
    { id: 3, name: 'Mohammad Usman', rating: 4, text: 'Good experience, though the waiting time was a bit long.', date: '2026-01-28' },
    { id: 4, name: 'Fatima Zahra', rating: 5, text: 'Excellent service and state-of-the-art facilities.', date: '2026-03-01' }
];

const realDoctorsData = [
    { name: "Dr Muhammad Yousaf Daud", phone: "0331-3444490", speciality: "Cardiologist", catId: "cardiology", time: "5:00 PM – 8:00 PM" },
    { name: "Dr Muhammad Imran", phone: "0331-3444490", speciality: "Cardiologist", catId: "cardiology", time: "6:00 PM – 9:00 PM" },
    { name: "Dr Tausif Ahmed", phone: "0331-3444490", speciality: "Pediatrician (Child Specialist)", catId: "pediatrics", time: "5:30 PM – 8:30 PM" },
    { name: "Dr Nasir Kazmi", phone: "0992-382521", speciality: "Medical Specialist", catId: "general-physician", time: "6:00 PM – 9:00 PM" },
    { name: "Dr Anees-ur-Rehman", phone: "0333-5038613", speciality: "Child Specialist", catId: "pediatrics", time: "5:00 PM – 8:00 PM" },
    { name: "Dr Sajid Kazmi", phone: "0992-385853", speciality: "Eye Specialist", catId: "ophthalmology", time: "5:30 PM – 8:30 PM" },
    { name: "Dr Tahira Sajjad", phone: "0992-385853", speciality: "ENT Specialist", catId: "ent", time: "5:00 PM – 7:30 PM" },
    { name: "Dr Haroon-ur-Rashid", phone: "0300-5617286", speciality: "Dermatologist (Skin Specialist)", catId: "dermatology", time: "6:00 PM – 9:00 PM" },
    { name: "Dr Babar Khalil", phone: "0992-383585", speciality: "Orthopedic Specialist", catId: "orthopedic", time: "5:00 PM – 8:00 PM" },
    { name: "Dr Ahsen Naveed Irfan", phone: "0997-302204", speciality: "Neurologist", catId: "neurology", time: "6:00 PM – 9:00 PM" },
    { name: "Dr Saeed Irfan", phone: "0300-9119250", speciality: "Neuro Psychiatrist", catId: "psychiatry", time: "5:30 PM – 8:30 PM" },
    { name: "Dr Atyya Bibi Khan", phone: "Hospital Contact", speciality: "Gynecologist", catId: "gynecology", time: "4:30 PM – 7:30 PM" },
    { name: "Dr Bushra Aaqil", phone: "Hospital Contact", speciality: "Ophthalmologist", catId: "ophthalmology", time: "5:00 PM – 8:00 PM" },
    { name: "Dr Abid ur Rehman", phone: "Hospital Contact", speciality: "Orthopedic Surgeon", catId: "orthopedic", time: "6:00 PM – 9:00 PM" },
    { name: "Dr Saqib Saeed", phone: "Hospital Contact", speciality: "Neurologist", catId: "neurology", time: "5:30 PM – 8:30 PM" }
];

const doctors = realDoctorsData.map((doc, i) => {
    // Generate realistic slots based on provided time range (e.g. "5:00 PM – 8:00 PM")
    const slots = [];
    const [startSpan, endSpan] = doc.time.split(" – ");

    // Parse start time
    let [startTime, startMod] = startSpan.split(" ");
    let [startHour, startMin] = startTime.split(":").map(Number);

    // Parse end time
    let [endTime, endMod] = endSpan.split(" ");
    let [endHour, endMin] = endTime.split(":").map(Number);

    // Simple 30 min slot generator
    let currH = startHour;
    let currM = startMin;
    let currMod = startMod;

    while (currH !== endHour || currM !== endMin) {
        let mStr = currM === 0 ? "00" : "30";
        slots.push(`${currH}:${mStr} ${currMod}`);

        currM += 30;
        if (currM >= 60) {
            currM = 0;
            currH += 1;
            if (currH === 12 && currMod === "AM") currMod = "PM";
            if (currH > 12) currH = 1;
        }
    }

    return {
        id: i + 1,
        name: doc.name,
        speciality: doc.speciality,
        specialityId: doc.catId, // Maps to our categories array
        experience: Math.floor(Math.random() * 15) + 10, // Default 10-25 yrs
        fee: Math.floor(Math.random() * 1500) + 1000,
        clinic: 'Modern Medical Plaza, Karachi',
        phone: doc.phone,
        slots: slots.length > 0 ? slots : [doc.time], // Fallback to raw string if parsing fails
        rating: 4.5 + (Math.random() * 0.5), // 4.5 - 5.0
        image: `https://images.unsplash.com/photo-${[
            '1537368910025-700350fe46c7',
            '1559839734-2b71f1536783',
            '1594824476967-48c8b964273f',
            '1612349317150-e413f6a5b16d',
            '1622253692010-333f2da6031d'
        ][i % 5]}?auto=format&fit=crop&q=80&w=400`
    };
});
