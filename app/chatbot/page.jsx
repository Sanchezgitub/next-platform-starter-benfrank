'use client';

import Script from 'next/script';

export default function ChatbotLandingPage() {
    return (
        <div className="chatbot-landing">
            <style jsx global>{`
                .chatbot-landing {
                    font-family: Arial, sans-serif;
                    margin: 0;
                    padding: 0;
                    color: #333;
                    background: white;
                    min-height: 100vh;
                }
                .chatbot-landing header {
                    background: #2967A1;
                    color: white;
                    padding: 50px 20px;
                    text-align: center;
                }
                .chatbot-landing header h1 {
                    margin: 0;
                    font-size: 2.8em;
                }
                .chatbot-landing header p {
                    font-size: 1.2em;
                    margin-top: 10px;
                }
                .chatbot-landing section {
                    padding: 40px 20px;
                }
                .chatbot-landing .container {
                    max-width: 1100px;
                    margin: auto;
                }
                .chatbot-landing .btn-primary {
                    background: #D9AA3D;
                    color: #fff;
                    padding: 15px 30px;
                    text-decoration: none;
                    font-weight: bold;
                    border-radius: 4px;
                    display: inline-block;
                    border: none;
                    cursor: pointer;
                }
                .chatbot-landing .btn-primary:hover {
                    background: #c49a35;
                }
                .chatbot-landing .features {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 20px;
                }
                .chatbot-landing .feature-card {
                    flex: 1 1 260px;
                    border: 1px solid #e0e0e0;
                    padding: 20px;
                    border-radius: 6px;
                    background: #fafafa;
                }
                .chatbot-landing .feature-card h3 {
                    color: #2967A1;
                    margin-top: 0;
                }
                .chatbot-landing footer {
                    background: #f8f8f8;
                    padding: 20px;
                    text-align: center;
                    font-size: 0.9em;
                    color: #777;
                }
                .chatbot-landing h2 {
                    color: #2967A1;
                }
                .chatbot-landing ul, .chatbot-landing ol {
                    line-height: 1.8;
                }
                .chatbot-landing blockquote {
                    font-style: italic;
                    border-left: 4px solid #D9AA3D;
                    padding-left: 20px;
                    margin: 20px 0;
                    color: #555;
                }
                .chatbot-landing .section-alt {
                    background: #f4f4f4;
                }
                .chatbot-landing .cta-section {
                    text-align: center;
                    background: #2967A1;
                    color: white;
                    padding: 50px 20px;
                }
                .chatbot-landing .cta-section h2 {
                    color: white;
                }
                .chatbot-landing input, .chatbot-landing textarea {
                    width: 100%;
                    padding: 10px;
                    margin: 8px 0;
                    border: 1px solid #ccc;
                    border-radius: 4px;
                    box-sizing: border-box;
                }
                .chatbot-landing a {
                    color: #2967A1;
                }
            `}</style>

            {/* Hero */}
            <header>
                <div className="container">
                    <h1>AI Lead Qualifier & Customer Support Bot</h1>
                    <p>Turn website visitors into qualified leads, answer customer questions instantly, and scale your business without extra staff.</p>
                    <a href="#contact" className="btn-primary">Get Started</a>
                </div>
            </header>

            {/* Why It Matters */}
            <section>
                <div className="container">
                    <h2>Why Your Business Needs an AI Chatbot</h2>
                    <p>In today&apos;s competitive market, customers expect fast answers and instant support. Our AI chatbot powered by Chatbase helps your business:</p>
                    <ul>
                        <li><strong>Respond instantly</strong> to inquiries 24/7</li>
                        <li><strong>Qualify leads automatically</strong> before a human needs to intervene</li>
                        <li><strong>Reduce support costs</strong> by handling common questions</li>
                        <li><strong>Improve conversion rates</strong> with personalized engagement</li>
                        <li><strong>Boost customer satisfaction</strong> with faster responses</li>
                    </ul>
                </div>
            </section>

            {/* Features */}
            <section className="section-alt">
                <div className="container">
                    <h2>Key Benefits</h2>
                    <div className="features">
                        <div className="feature-card">
                            <h3>24/7 Availability</h3>
                            <p>Your website never sleeps — and neither does your bot. Answer questions anytime, even when your team is offline.</p>
                        </div>
                        <div className="feature-card">
                            <h3>Automated Lead Qualification</h3>
                            <p>Collect key lead info like name, email, needs, budget, and timing before handing off to sales.</p>
                        </div>
                        <div className="feature-card">
                            <h3>Instant Customer Support</h3>
                            <p>Resolve common support queries instantly, freeing up your team to focus on high-impact tasks.</p>
                        </div>
                        <div className="feature-card">
                            <h3>Easy Integration</h3>
                            <p>Works with your website, CRM, and tools you already use.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section>
                <div className="container">
                    <h2>How It Works</h2>
                    <ol>
                        <li><strong>Embed the Bot:</strong> Add your Chatbase embed script to your site in seconds.</li>
                        <li><strong>Chat with Visitors:</strong> The bot instantly engages visitors and answers queries.</li>
                        <li><strong>Collect Leads:</strong> It qualifies prospects and hands off hot leads to your team.</li>
                        <li><strong>Improve Conversions:</strong> Faster responses mean more sales and happier customers.</li>
                    </ol>
                </div>
            </section>

            {/* Use Cases */}
            <section className="section-alt">
                <div className="container">
                    <h2>Who Benefits Most</h2>
                    <p>This AI bot helps businesses that want to:</p>
                    <ul>
                        <li>Increase online conversions</li>
                        <li>Reduce customer support workload</li>
                        <li>Speed up lead qualification</li>
                        <li>Provide instant answers</li>
                    </ul>
                </div>
            </section>

            {/* Testimonials */}
            <section>
                <div className="container">
                    <h2>What Our Clients Say</h2>
                    <blockquote>&ldquo;We cut support response time in half and saw 30% more qualified leads in the first month!&rdquo;</blockquote>
                    <blockquote>&ldquo;Our reception team can now focus on high-value tasks while the bot handles routine questions.&rdquo;</blockquote>
                </div>
            </section>

            {/* Call to Action */}
            <section className="cta-section">
                <div className="container">
                    <h2>Ready to Get Started?</h2>
                    <p>Talk to us today to launch your AI Lead Qualifier & Support Bot.</p>
                    <a href="#contact" className="btn-primary">Start Now</a>
                </div>
            </section>

            {/* Contact */}
            <section id="contact">
                <div className="container">
                    <h2>Contact & Next Steps</h2>
                    <p>Fill out the form below or email <a href="mailto:info@example.com">info@example.com</a> to get set up.</p>
                    <form name="chatbot-contact" method="POST" data-netlify="true" netlify-honeypot="bot-field">
                        <input type="hidden" name="form-name" value="chatbot-contact" />
                        <p style={{ display: 'none' }}>
                            <label>
                                Don&apos;t fill this out if you&apos;re human: <input name="bot-field" />
                            </label>
                        </p>
                        <input type="text" name="name" placeholder="Your Name" required />
                        <input type="email" name="email" placeholder="Your Email" required />
                        <textarea name="message" placeholder="Tell us about your business needs" rows={5}></textarea>
                        <button type="submit" className="btn-primary">Send Message</button>
                    </form>
                </div>
            </section>

            {/* Footer */}
            <footer>
                <div className="container">
                    &copy; 2026 Lead Qualifier AI Bot — All Rights Reserved
                </div>
            </footer>

            {/* Chatbase Script */}
            <Script
                id="chatbase-script"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: `
                        (function(){if(!window.chatbase||window.chatbase("getState")!=="initialized"){window.chatbase=(...arguments)=>{if(!window.chatbase.q){window.chatbase.q=[]}window.chatbase.q.push(arguments)};window.chatbase=new Proxy(window.chatbase,{get(target,prop){if(prop==="q"){return target.q}return(...args)=>target(prop,...args)}})}const onLoad=function(){const script=document.createElement("script");script.src="https://www.chatbase.co/embed.min.js";script.id="Jv4sUcp4eYn0hyzvzrk_k";script.domain="www.chatbase.co";document.body.appendChild(script)};if(document.readyState==="complete"){onLoad()}else{window.addEventListener("load",onLoad)}})();
                    `
                }}
            />
        </div>
    );
}
