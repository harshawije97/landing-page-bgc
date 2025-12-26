import { Badge } from "@/components/ui/badge"

export const sections = [
    {
        id: 'hero',
        subtitle: <Badge variant="outline" className="text-white border-white">Coming Soon</Badge>,
        title: "Hello Everyone 👋"
    },
    {
        id: 'about',
        title: 'We are back',
        content: 'Thank you for trusting Bluegrass Cellular over the years. Your continued support means everything to us.'
    },
    {
        id: 'experience',
        title: 'New Digital Experience',
        content: 'We’re introducing an improved web experience with faster access and enhanced services.'
    },
    {
        id: 'coming-soon',
        title: 'Coming Soon',
        content: 'Something better is on the way. We’re cooking behind the scenes to deliver an experience you’ll love ❤️'
    },
    {
        id: 'join',
        title: 'Connect with us',
        content: 'Have an urgent question? Call us or send a message and our team will assist you right away.',
        showButton: true,
        buttonText: 'Call Us'
    },
]
