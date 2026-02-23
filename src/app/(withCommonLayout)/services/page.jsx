import Link from "next/link";

import ServiceCard from "@/Components/ServicesComponent/ServiceCard";

export const servicesData = [
    {
        id: 1,
        slug: "elder-care",
        title: "Elder Care Service",
        category: "Elder",
        shortDesc: "Professional elderly home care support.",
        longDescription:
            "Our Elder Care Service provides complete physical and emotional support for senior citizens. We ensure comfort, safety, and dignity at home with trained caregivers available full-time or part-time.",

        image:
            "https://royalhealthcure.com/wp-content/uploads/2023/12/Young-Woman-Serving-Dinner.jpg",

        gallery: [
            "https://royalhealthcure.com/wp-content/uploads/2023/12/Young-Woman-Serving-Dinner.jpg",
            "https://images.pexels.com/photos/7551657/pexels-photo-7551657.jpeg"
        ],

        price: "৳12,000 / Month",
        duration: "Full Time / Part Time",
        availability: "24/7 Available",
        caregiverType: "Certified Female/Male Caregiver",
        experienceYears: "3+ Years Experience",

        rating: 4.8,
        totalReviews: 120,

        serviceIncludes: [
            "24/7 Monitoring",
            "Medicine Reminder",
            "Bathing & Hygiene Support",
            "Daily Meal Assistance",
            "Emotional Companion"
        ],

        serviceProcess: [
            "Book Service Online",
            "Free Consultation",
            "Caregiver Assigned",
            "Service Start Within 24 Hours"
        ],

        faq: [
            {
                question: "Is caregiver trained?",
                answer: "Yes, all caregivers are professionally trained and verified."
            },
            {
                question: "Is emergency support available?",
                answer: "Yes, we provide 24/7 emergency support."
            }
        ]
    },

    {
        id: 2,
        slug: "baby-care",
        title: "Baby Care Service",
        category: "Baby",
        shortDesc: "Safe and loving babysitting service.",
        longDescription:
            "Our Baby Care Service ensures your child receives loving and professional care. We provide trained babysitters for newborns and toddlers with complete safety and hygiene.",

        image:
            "https://www.felixhospital.com/sites/default/files/2025-04/mother-%20and-child-care-at-home.jpg",

        gallery: [
            "https://www.felixhospital.com/sites/default/files/2025-04/mother-%20and-child-care-at-home.jpg",
            "https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg"
        ],

        price: "৳10,000 / Month",
        duration: "Hourly / Full Time",
        availability: "Day & Night Service",
        caregiverType: "Trained Babysitter",
        experienceYears: "2+ Years Experience",

        rating: 4.7,
        totalReviews: 95,

        serviceIncludes: [
            "Newborn Specialist",
            "Feeding Support",
            "Diaper Changing",
            "Play & Learning Activities",
            "Night Care"
        ],

        serviceProcess: [
            "Choose Service Plan",
            "Schedule Interview",
            "Babysitter Assigned",
            "Start Care Service"
        ],

        faq: [
            {
                question: "Are babysitters background verified?",
                answer: "Yes, all babysitters are background checked."
            },
            {
                question: "Can I hire for night care only?",
                answer: "Yes, night-only plans are available."
            }
        ]
    },

    {
        id: 3,
        slug: "patient-care",
        title: "Patient Care Service",
        category: "Patient",
        shortDesc: "Professional home nursing support.",
        longDescription:
            "Our Patient Care Service provides certified nurses and caregivers for post-surgery and critical patients at home with complete medical monitoring.",

        image:
            "https://www.anbusrisaihomenursing.com/Assets/img/service_banner/post-operative-care.webp",

        gallery: [
            "https://www.anbusrisaihomenursing.com/Assets/img/service_banner/post-operative-care.webp",
            "https://images.pexels.com/photos/7089401/pexels-photo-7089401.jpeg"
        ],

        price: "৳15,000 / Month",
        duration: "Full Time",
        availability: "24/7 Emergency Service",
        caregiverType: "Certified Nurse",
        experienceYears: "5+ Years Experience",

        rating: 4.9,
        totalReviews: 140,

        serviceIncludes: [
            "Injection & Saline",
            "Post Surgery Care",
            "Vital Monitoring",
            "Bedridden Support",
            "Medical Reporting"
        ],

        serviceProcess: [
            "Doctor Consultation",
            "Care Plan Setup",
            "Assign Nurse",
            "Continuous Monitoring"
        ],

        faq: [
            {
                question: "Do you provide ICU setup at home?",
                answer: "Yes, we offer ICU support setup."
            }
        ]
    },

    {
        id: 4,
        slug: "disability-care",
        title: "Disability Support Service",
        category: "Special Care",
        shortDesc: "Dedicated care for physically challenged individuals.",
        longDescription:
            "We provide compassionate caregivers for individuals with disabilities ensuring safe mobility and daily living assistance.",

        image:
            "https://images.pexels.com/photos/7551662/pexels-photo-7551662.jpeg",

        gallery: [
            "https://images.pexels.com/photos/7551662/pexels-photo-7551662.jpeg"
        ],

        price: "৳13,000 / Month",
        duration: "Flexible Plans",
        availability: "Daily Support",
        caregiverType: "Special Care Assistant",
        experienceYears: "4+ Years Experience",

        rating: 4.6,
        totalReviews: 80,

        serviceIncludes: [
            "Mobility Assistance",
            "Personal Hygiene Support",
            "Daily Routine Help",
            "Therapy Assistance"
        ],

        serviceProcess: [
            "Assessment",
            "Care Plan Design",
            "Assign Specialist",
            "Daily Monitoring"
        ],

        faq: [
            {
                question: "Are caregivers trained for special needs?",
                answer: "Yes, they are professionally trained."
            }
        ]
    },

    {
        id: 5,
        slug: "post-surgery-care",
        title: "Post Surgery Care",
        category: "Patient",
        shortDesc: "Recovery support at home after surgery.",
        longDescription:
            "We assist patients after surgery with medication management, wound care and full-time monitoring for safe recovery.",

        image:
            "https://images.pexels.com/photos/7089629/pexels-photo-7089629.jpeg",

        gallery: [
            "https://images.pexels.com/photos/7089629/pexels-photo-7089629.jpeg"
        ],

        price: "৳18,000 / Month",
        duration: "Temporary / Full Time",
        availability: "24 Hour Service",
        caregiverType: "Certified Medical Assistant",
        experienceYears: "5+ Years Experience",

        rating: 4.8,
        totalReviews: 60,

        serviceIncludes: [
            "Wound Dressing",
            "Medication Tracking",
            "Physio Support",
            "Doctor Coordination"
        ],

        serviceProcess: [
            "Medical Review",
            "Assign Nurse",
            "Daily Monitoring",
            "Recovery Report"
        ],

        faq: [
            {
                question: "Do you coordinate with doctors?",
                answer: "Yes, we maintain regular communication with doctors."
            }
        ]
    },

    {
        id: 6,
        slug: "maid-service",
        title: "Home Maid Service",
        category: "Home Support",
        shortDesc: "Trusted and trained housemaids.",
        longDescription:
            "Our maid service provides reliable home assistance including cleaning, cooking and household support.",

        image:
            "https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg",

        gallery: [
            "https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg"
        ],

        price: "৳8,000 / Month",
        duration: "Full Time / Part Time",
        availability: "Daily Service",
        caregiverType: "Verified Maid",
        experienceYears: "2+ Years Experience",

        rating: 4.5,
        totalReviews: 110,

        serviceIncludes: [
            "House Cleaning",
            "Cooking Assistance",
            "Laundry Support",
            "Child Assistance"
        ],

        serviceProcess: [
            "Select Plan",
            "Interview Maid",
            "Assign Maid",
            "Service Start"
        ],

        faq: [
            {
                question: "Are maids verified?",
                answer: "Yes, all maids are ID verified."
            }
        ]
    }
];

export default function ServicesPage() {


    return (
        <section className="pb-16 bg-gray-100">
            <div className=" mx-auto px-6">
                <h1 className="heading-title">All Services</h1>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {servicesData.map((service) => (
                        <ServiceCard key={service?.id} service={service}></ServiceCard>
                    ))}
                </div>

            </div>
        </section>
    );
}