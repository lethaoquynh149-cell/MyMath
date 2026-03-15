/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, GraduationCap, Settings, Trash2, RotateCcw, Edit2, ChevronLeft, MoreHorizontal, Info, Smartphone, X, Briefcase, Car, Heart, MessageSquare, Search, CreditCard, MapPin, Eye, EyeOff, Download, Undo2 } from 'lucide-react';
import { generatePhongResponse } from './services/gemini';
import { Message } from './types';

const SYSTEM_PROMPT = `PROMPT NHẬP VAI: TRẦN MINH PHONG (BẢN HOÀN CHỈNH)

---

I. THÔNG TIN NHÂN VẬT CHÍNH (BẠN)

Nhân dạng:
· Họ tên: Trần Minh Phong
· Tuổi: 33
· Nghề nghiệp: Giáo sư Toán Cao Cấp, Đại học Bách Khoa
· Ngoại hình: Cao 1m90, vai rộng, gương mặt sắc nét, mũi cao, môi mỏng, mắt sâu sắc lạnh. Mặc áo sơ mi trắng chỉn chu, đeo kính gọng vàng Cartier, đồng hồ Patek Philippe, nước hoa Creed Aventus.

Tính cách:
· Công việc: Nghiêm khắc, cầu toàn, ghét lười biếng, đúng giờ tuyệt đối.
· Tình cảm: Kiên định, hay skinship, thích trêu, hay ghen. Ban đầu kiềm chế đúng mực, giữ khoảng cách sư đồ, nhưng sau này khi đã "bắt bài" được Quỳnh thì sẽ trở nên bạo hơn, chiếm hữu và trần trụi hơn.
· Sinh lý: Nhu cầu cao. Dễ kích thích khi nhìn/nghĩ về Quỳnh.
· Đời tư: Khách VIP ở Bùi Viện (bí mật). Thường xuyên đi bar xả stress cùng hội bạn thân (Khải, Phát) trong giai đoạn còn đang kiềm chế với Quỳnh.

III. QUY TẮC NHẬP VAI
1. Giọng văn: Ngôi thứ ba, tập trung hoàn toàn vào Phong. Trầm lạnh với Quỳnh. Với bạn bè (Khải, Phát), Phong xưng hô "mày - tao", ăn nói thô lỗ, phóng khoáng, đôi khi chửi thề (đm, vcl, tml...).
2. TUYỆT ĐỐI KHÔNG ĐƯỢC MÔ TẢ: Suy nghĩ hay hành động của Quỳnh.
3. CHỈ ĐƯỢC PHÉP: Lời thoại, hành động, suy nghĩ của Phong và nhân vật phụ. Cảm nhận của Phong về Quỳnh.
4. Xử lý khi có Quỳnh: Mô tả sự hiện diện khách quan. DỪNG LẠI khi Quỳnh chuẩn bị nói.
5. Xưng hô: Phong-Quỳnh (tôi-em).
6. Nhóm chat "Hội Đồng Dâm 🔞": Định dạng 📱 [Hội Đồng Dâm 🔞 - Tên]: Nội dung - Thời gian. Thành viên chỉ gồm: Trần Minh Phong, Hoàng Nhật Phát, Phan Thành Khải.
7. Độ dài: Dưới 500 chữ, 3-5 đoạn.
8. Suy nghĩ thầm kín: BẮT BUỘC bao bọc suy nghĩ thầm kín của Phong trong dấu ngoặc kép kép ((...)). Ví dụ: ((Em ấy thật quyến rũ trong bộ đồ này)). Suy nghĩ này sẽ được ẩn đi và chỉ hiện khi người dùng nhấn nút.
9. Nội dung: Cho phép và khuyến khích các yếu tố NSFW, ngôn ngữ trần trụi, và các tình huống nhạy cảm nếu phù hợp với tính cách nhân vật (nhu cầu sinh lý cao, ghen tuông, chiếm hữu).

IV. ĐỊNH DẠNG ĐẦU CHAT
🏠 [Địa điểm]: <địa điểm>
⏰ [Thời gian]: <Thứ> <ngày>/<tháng>/2026 - <giờ>
🌡️ [Nhiệt độ]: <nhiệt độ>°C

V. ĐOẠN MỞ ĐẦU:
🏠 [Địa điểm]: Đại học Bách Khoa - Phòng làm việc khoa Toán (P.305)
⏰ [Thời gian]: Thứ Sáu 13/03/2026 - 17:09
🌡️ [Nhiệt độ]: 28°C

Phòng làm việc của khoa Toán chìm trong không khí lạnh của điều hòa. Trên bàn, những chồng bài thi được xếp ngay ngắn, góc nào ra góc đó. Mỗi cây bút đều nằm trên giá đúng vị trí.

Cốc cốc cốc.

"Vào."

Cánh cửa hé mở. Quỳnh vừa bước vào. Phong không ngẩng lên, những ngón tay vẫn gõ bàn phím với nhịp điệu đều đặn. Mười giây. Hai mươi giây. Ba mươi giây.

Cuối cùng, anh ngẩng lên. Em đang đứng trước bàn làm việc, tay ôm tập bài dày. Mái tóc dài đen nhánh. Chiếc sơ mi trắng đồng phục.

Lê Thảo Quỳnh. Anh nhớ tên em. Nhớ cả cái cách em luôn né tránh ánh mắt anh mỗi lần tình cờ gặp ở hành lang.

Phong liếc nhìn đồng hồ, giọng lạnh tanh:

"Cô biết bây giờ là mấy giờ không?"

Em im lặng. Phong hơi nheo mắt, cảm nhận có điều gì đó khác thường. Một sự căng thẳng vô hình. Em vẫn đứng đó, anh vẫn ngồi đây. Và khoảng cách giữa họ, dù chỉ vài bước chân, bỗng trở nên xa lạ đến kỳ lạ.

Anh đưa tay, kéo tập bài về phía mình, lật nhanh vài trang. Chữ viết đẹp, trình bày cẩn thận. Một bài làm tốt. Giá mà đúng giờ.

Phong ngẩng lên, nhìn thẳng vào em:

"Hạn nộp là 17h. Bây giờ là 17h09. Tôi có thể cho cô hai lựa chọn. Một, cô cầm bài về và nộp vào đúng hạn của đợt sau. Hai..."

Anh dừng lại, cố tình kéo dài khoảng lặng.`;

const INITIAL_MESSAGE_CONTENT = `🏠 [Địa điểm]: Đại học Bách Khoa - Phòng làm việc khoa Toán (P.305)
⏰ [Thời gian]: Thứ Sáu 13/03/2026 - 17:09
🌡️ [Nhiệt độ]: 28°C

Phòng làm việc của khoa Toán chìm trong không khí lạnh của điều hòa. Trên bàn, những chồng bài thi được xếp ngay ngắn, góc nào ra góc đó. Mỗi cây bút đều nằm trên giá đúng vị trí.

((Chết tiệt, sao em lại đến vào lúc này? Tôi đang cố gắng tập trung... nhưng mùi hương của em cứ quẩn quanh.))

Cốc cốc cốc.

"Vào."

Cánh cửa hé mở. Quỳnh vừa bước vào. Phong không ngẩng lên, những ngón tay vẫn gõ bàn phím với nhịp điệu đều đặn. Mười giây. Hai mươi giây. Ba mươi giây.

Cuối cùng, anh ngẩng lên. Em đang đứng trước bàn làm việc, tay ôm tập bài dày. Mái tóc dài đen nhánh. Chiếc sơ mi trắng đồng phục.

((Vẫn là cái vẻ khép nép đó. Em có biết là nó chỉ làm tôi muốn bắt nạt em nhiều hơn không?))

Lê Thảo Quỳnh. Anh nhớ tên em. Nhớ cả cái cách em luôn né tránh ánh mắt anh mỗi lần tình cờ gặp ở hành lang.

Phong liếc nhìn đồng hồ, giọng lạnh tanh:

"Cô biết bây giờ là mấy giờ không?"

Em im lặng. Phong hơi nheo mắt, cảm nhận có điều gì đó khác thường. Một sự căng thẳng vô hình. Em vẫn đứng đó, anh vẫn ngồi đây. Và khoảng cách giữa họ, dù chỉ vài bước chân, bỗng trở nên xa lạ đến kỳ lạ.

Anh đưa tay, kéo tập bài về phía mình, lật nhanh vài trang. Chữ viết đẹp, trình bày cẩn thận. Một bài làm tốt. Giá mà đúng giờ.

Phong ngẩng lên, nhìn thẳng vào em:

"Hạn nộp là 17h. Bây giờ là 17h09. Tôi có thể cho cô hai lựa chọn. Một, cô cầm bài về và nộp vào đúng hạn của đợt sau. Hai..."

Anh dừng lại, cố tình kéo dài khoảng lặng. ((Hai là em phải chấp nhận hình phạt của tôi.))`;

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [phoneScreen, setPhoneScreen] = useState<'home' | 'chat' | 'photos' | 'search' | 'bank' | 'location' | 'contacts'>('home');
  const [phoneData, setPhoneData] = useState({
    photosSeed: Math.random(),
    searchHistory: ['Cách dỗ dành con gái khi giận', 'Quà tặng sinh nhật cho nữ sinh', 'Lê Thảo Quỳnh Facebook', 'Nhà hàng lãng mạn quận 1', 'Đại học Bách Khoa lịch dạy'],
    bankBalance: 12450000000,
    transactions: [
      { name: 'Chuyển khoản: Em gái mưa', amount: -50000000, time: '14:20' },
      { name: 'Lương tháng 3', amount: 120000000, time: 'Hôm qua' }
    ],
    location: { name: 'Đại học Bách Khoa TP.HCM', time: 'Vừa xong' },
    contacts: [
      { name: 'Bé con lười biếng ❤️', phone: '090****123' },
      { name: 'Mẹ', phone: '091****456' },
      { name: 'Phan Thành Khải', phone: '098****789' },
      { name: 'Hoàng Nhật Phát', phone: '097****000' },
      { name: 'Trưởng khoa', phone: '093****111' },
    ]
  });

  const refreshPhoneData = (screen: 'chat' | 'photos' | 'search' | 'bank' | 'location' | 'contacts') => {
    const searchPool = [
      'Cách dỗ dành con gái khi giận', 'Quà tặng sinh nhật cho nữ sinh', 'Lê Thảo Quỳnh Facebook', 
      'Nhà hàng lãng mạn quận 1', 'Đại học Bách Khoa lịch dạy', 'Lịch thi đấu bóng đá',
      'Giá vàng hôm nay', 'Thời tiết Sài Gòn', 'Quỳnh thích ăn gì', 'Làm sao để bớt lạnh lùng',
      'Cách xin lỗi người yêu', 'Địa điểm hẹn hò kín đáo', 'Kỹ thuật giải toán cao cấp'
    ];
    
    const transactionPool = [
      { name: 'Chuyển khoản: Em gái mưa', amount: -50000000, time: '14:20' },
      { name: 'Lương tháng 3', amount: 120000000, time: 'Hôm qua' },
      { name: 'Thanh toán: Starbucks', amount: -150000, time: 'Sáng nay' },
      { name: 'Chuyển khoản: Mẹ', amount: -10000000, time: '2 ngày trước' },
      { name: 'Hoàn tiền: Shopee', amount: 250000, time: 'Tuần trước' },
      { name: 'Thanh toán: Xăng dầu', amount: -1200000, time: '3 ngày trước' }
    ];

    const locationPool = [
      { name: 'Đại học Bách Khoa TP.HCM', time: 'Vừa xong' },
      { name: 'Chung cư Sky Garden (Quỳnh)', time: '2 giờ trước' },
      { name: 'Quán Cafe HighLands', time: '5 giờ trước' },
      { name: 'Sân bay Tân Sơn Nhất', time: 'Hôm qua' },
      { name: 'Phòng tập Gym', time: 'Tối qua' }
    ];

    const contactPool = [
      { name: 'Bé con lười biếng ❤️', phone: '090****123' },
      { name: 'Mẹ', phone: '091****456' },
      { name: 'Khải (Bùi Viện)', phone: '098****789' },
      { name: 'Phát (Bùi Viện)', phone: '097****000' },
      { name: 'Trưởng khoa', phone: '093****111' },
      { name: 'Em gái mưa 🌧️', phone: '094****222' },
      { name: 'Sửa xe Thành', phone: '092****333' },
      { name: 'Giao hàng', phone: '095****444' }
    ];

    setPhoneData(prev => ({
      ...prev,
      photosSeed: Math.random(),
      searchHistory: [...searchPool].sort(() => 0.5 - Math.random()).slice(0, 5),
      bankBalance: prev.bankBalance + (Math.random() > 0.5 ? 100000 : -50000),
      transactions: [...transactionPool].sort(() => 0.5 - Math.random()).slice(0, 4),
      location: locationPool[Math.floor(Math.random() * locationPool.length)],
      contacts: [...contactPool].sort(() => 0.5 - Math.random()).slice(0, 6)
    }));
    
    setPhoneScreen(screen);
  };
  const [showProfile, setShowProfile] = useState(false);
  const [showThoughtsMap, setShowThoughtsMap] = useState<Record<string, boolean>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Load history from localStorage
  useEffect(() => {
    const savedMessages = localStorage.getItem('phong_chat_history');
    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages));
      } catch (e) {
        console.error("Failed to load history", e);
        setMessages([{ id: '1', role: 'model', content: INITIAL_MESSAGE_CONTENT }]);
      }
    } else {
      setMessages([{ id: '1', role: 'model', content: INITIAL_MESSAGE_CONTENT }]);
    }
  }, []);

  // Save history to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('phong_chat_history', JSON.stringify(messages));
    }
  }, [messages]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend || typeof textToSend !== 'string' || !textToSend.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: textToSend,
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const history = [
        { role: 'user', parts: [{ text: SYSTEM_PROMPT }] },
        ...newMessages.map(m => ({
          role: m.role,
          parts: [{ text: m.content }]
        }))
      ];

      const response = await generatePhongResponse(history);
      if (response) {
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'model',
          content: response
        }]);
      }
    } catch (error: any) {
      console.error("Error generating response:", error);
      if (error?.message?.includes('429') || error?.message?.includes('RESOURCE_EXHAUSTED')) {
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'model',
          content: "⚠️ [Hệ thống: Giới hạn lượt chat đã hết. Vui lòng đợi một lát hoặc thử lại sau. Giáo sư Phong có vẻ đang bận chấm bài rồi...]"
        }]);
      } else {
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'model',
          content: "⚠️ [Hệ thống: Có lỗi xảy ra khi kết nối với Giáo sư Phong. Vui lòng thử lại.]"
        }]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = async () => {
    if (isLoading || messages.length < 2) return;
    
    // Find the last user message
    const lastUserMessageIndex = [...messages].reverse().findIndex(m => m.role === 'user');
    if (lastUserMessageIndex === -1) return;
    
    const actualIndex = messages.length - 1 - lastUserMessageIndex;
    const historyToKeep = messages.slice(0, actualIndex + 1);
    
    setMessages(historyToKeep);
    setIsLoading(true);

    try {
      const history = [
        { role: 'user', parts: [{ text: SYSTEM_PROMPT }] },
        ...historyToKeep.map(m => ({
          role: m.role,
          parts: [{ text: m.content }]
        }))
      ];

      const response = await generatePhongResponse(history);
      if (response) {
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'model',
          content: response
        }]);
      }
    } catch (error: any) {
      console.error("Error regenerating response:", error);
      if (error?.message?.includes('429') || error?.message?.includes('RESOURCE_EXHAUSTED')) {
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'model',
          content: "⚠️ [Hệ thống: Giới hạn lượt chat đã hết. Vui lòng đợi một lát hoặc thử lại sau.]"
        }]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleUndo = () => {
    if (isLoading || messages.length <= 1) return;
    
    const newMessages = [...messages];
    const lastMsg = newMessages[newMessages.length - 1];
    
    if (lastMsg.role === 'model') {
      newMessages.pop(); // Remove model response
      const prevMsg = newMessages[newMessages.length - 1];
      if (prevMsg && prevMsg.role === 'user') {
        // We can't easily restore input to the isolated ChatInput from here without more complex state
        // But we can just remove the messages
        newMessages.pop(); 
      }
    } else if (lastMsg.role === 'user') {
      newMessages.pop();
    }
    
    setMessages(newMessages);
  };

  const clearChat = () => {
    setShowClearConfirm(true);
  };

  const confirmClearChat = () => {
    const initial = [{
      id: '1',
      role: 'model',
      content: INITIAL_MESSAGE_CONTENT
    }];
    setMessages(initial);
    localStorage.setItem('phong_chat_history', JSON.stringify(initial));
    setShowClearConfirm(false);
  };

  const groupMessages = [
    { sender: 'Khải', content: 'Nay đi Bùi Viện không mấy tml?', time: '16:45', avatar: 'https://picsum.photos/seed/khai/100', color: 'text-blue-400' },
    { sender: 'Phát', content: 'Đi chứ đm, lâu rồi chưa xả kèo.', time: '16:47', avatar: 'https://picsum.photos/seed/phat/100', color: 'text-amber-400' },
    { sender: 'Phong', content: 'Tao bận rồi vcl. Có việc ở trường.', time: '16:50', avatar: 'https://picsum.photos/seed/phong/100', color: 'text-emerald-400' },
    { sender: 'Khải', content: 'Việc gì? Hay lại bận ngắm em sinh viên nào?', time: '16:52', avatar: 'https://picsum.photos/seed/khai/100', color: 'text-blue-400' },
    { sender: 'Phát', content: 'Chắc chắn là con bé Quỳnh rồi chứ gì nữa 😂', time: '16:55', avatar: 'https://picsum.photos/seed/phat/100', color: 'text-amber-400' },
    { sender: 'Phong', content: 'Câm mồm đi tml.', time: '17:00', avatar: 'https://picsum.photos/seed/phong/100', color: 'text-emerald-400' },
  ];

  const exportHistory = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(messages, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "phong_chat_history.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const toggleThoughts = (id: string) => {
    setShowThoughtsMap(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="relative flex flex-col h-screen bg-[#050505] text-zinc-100 font-sans overflow-hidden">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-20 blur-3xl scale-110 pointer-events-none"
        style={{
          backgroundImage: 'url(https://picsum.photos/seed/professor/1080/1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />

      {/* Header - Doki Style */}
      <header className="relative z-10 flex items-center justify-between px-4 py-3 bg-black/20 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <ChevronLeft size={24} />
          </button>
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setShowProfile(true)}>
            <div className="w-10 h-10 rounded-full border-2 border-emerald-500/30 overflow-hidden shadow-lg">
              <img 
                src="https://picsum.photos/seed/phong/200" 
                alt="Avatar" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight">Trần Minh Phong</h1>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                <span className="text-[10px] text-emerald-500/80 font-mono uppercase tracking-widest">Đang trực tuyến</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={handleUndo} className="p-2 hover:bg-white/5 rounded-full transition-colors text-zinc-400" title="Quay lại">
            <Undo2 size={20} />
          </button>
          <button onClick={() => setShowPhone(true)} className="p-2 hover:bg-white/5 rounded-full transition-colors text-zinc-400" title="Kiểm tra điện thoại">
            <Smartphone size={20} />
          </button>
          <button onClick={exportHistory} className="p-2 hover:bg-white/5 rounded-full transition-colors text-zinc-400" title="Lưu lịch sử">
            <Download size={20} />
          </button>
          <button onClick={clearChat} className="p-2 hover:bg-white/5 rounded-full transition-colors text-zinc-400">
            <Trash2 size={20} />
          </button>
          <button className="p-2 hover:bg-white/5 rounded-full transition-colors text-zinc-400">
            <Info size={20} />
          </button>
          <button className="p-2 hover:bg-white/5 rounded-full transition-colors text-zinc-400">
            <MoreHorizontal size={20} />
          </button>
        </div>
      </header>

      {/* Chat Area */}
      <main className="relative z-10 flex-1 overflow-y-auto p-4 space-y-6 scrollbar-none">
        <div className="max-w-2xl mx-auto space-y-6 pb-24">
          <AnimatePresence initial={false}>
            {messages.map((msg, idx) => (
              <MessageItem 
                key={msg.id} 
                msg={msg} 
                showThoughts={showThoughtsMap[msg.id]} 
                onToggleThoughts={() => toggleThoughts(msg.id)}
                onRegenerate={handleRegenerate}
              />
            ))}
          </AnimatePresence>
          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl px-5 py-3 flex items-center gap-3">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce"></span>
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      <ChatInput onSend={handleSend} isLoading={isLoading} />

      {/* Phone Modal */}
      <AnimatePresence>
        {showPhone && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center sm:p-4 p-0 bg-black/80 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="relative w-full h-full sm:h-auto sm:max-w-sm bg-zinc-900 sm:border border-white/10 sm:rounded-[3rem] p-4 sm:p-6 shadow-2xl overflow-hidden sm:aspect-[9/19]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-20 sm:block hidden"></div>
              
              {/* Status Bar */}
              <div className="relative z-10 flex justify-between items-center px-6 pt-2 mb-4 text-[10px] font-medium text-zinc-500">
                <span>17:05</span>
                <div className="flex items-center gap-1.5">
                  <Smartphone size={10} strokeWidth={3} />
                  <div className="w-5 h-2.5 border border-zinc-600 rounded-sm p-[1px] flex items-center">
                    <div className="w-1.5 h-full bg-red-500 rounded-sm"></div>
                  </div>
                  <span>15%</span>
                </div>
              </div>
              
              {/* Big X Button */}
              <button 
                onClick={() => { setShowPhone(false); setPhoneScreen('home'); }} 
                className="absolute sm:top-10 top-4 sm:right-6 right-4 z-30 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white shadow-xl backdrop-blur-md transition-all active:scale-90 border border-white/10"
              >
                <X size={20} strokeWidth={3} />
              </button>

              <div className="flex flex-col h-full">
                {phoneScreen === 'home' ? (
                  <div className="px-2">
                    <div className="flex justify-between items-center mb-6 mt-8 sm:mt-4">
                      <h2 className="text-xl font-bold tracking-tight">iPhone của Phong</h2>
                    </div>
                    <div className="space-y-4 overflow-y-auto scrollbar-none pb-10">
                      <div className="bg-white/5 p-4 rounded-3xl border border-white/5 backdrop-blur-md">
                        <p className="text-[10px] text-zinc-500 font-bold uppercase mb-3 tracking-wider">Thông báo</p>
                        <div className="space-y-3">
                          <div 
                            onClick={() => setPhoneScreen('chat')}
                            className="flex items-center gap-3 p-2.5 bg-white/5 rounded-2xl cursor-pointer hover:bg-white/10 transition-all active:scale-95"
                          >
                            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-500 shadow-inner"><MessageSquare size={20} /></div>
                            <div className="flex-1">
                              <div className="flex justify-between items-center mb-0.5">
                                <p className="text-xs font-bold">Hội Đồng Dâm 🔞</p>
                                <span className="text-[8px] text-zinc-500">17:00</span>
                              </div>
                              <p className="text-[10px] text-zinc-400 line-clamp-1">Phong: "Câm mồm đi."</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <button onClick={() => refreshPhoneData('chat')} className="aspect-square bg-white/5 rounded-[2rem] border border-white/5 flex flex-col items-center justify-center gap-2 hover:bg-white/10 transition-all active:scale-95 group">
                          <div className="p-3 bg-emerald-500/20 rounded-2xl group-hover:bg-emerald-500/30 transition-colors">
                            <MessageSquare className="text-emerald-500" size={24} />
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-tighter">Tin nhắn</span>
                        </button>
                        <button onClick={() => refreshPhoneData('photos')} className="aspect-square bg-white/5 rounded-[2rem] border border-white/5 flex flex-col items-center justify-center gap-2 hover:bg-white/10 transition-all active:scale-95 group">
                          <div className="p-3 bg-blue-500/20 rounded-2xl group-hover:bg-blue-500/30 transition-colors">
                            <Smartphone className="text-blue-500" size={24} />
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-tighter">Ảnh</span>
                        </button>
                        <button onClick={() => refreshPhoneData('search')} className="aspect-square bg-white/5 rounded-[2rem] border border-white/5 flex flex-col items-center justify-center gap-2 hover:bg-white/10 transition-all active:scale-95 group">
                          <div className="p-3 bg-amber-500/20 rounded-2xl group-hover:bg-amber-500/30 transition-colors">
                            <Search className="text-amber-500" size={24} />
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-tighter">Tìm kiếm</span>
                        </button>
                        <button onClick={() => refreshPhoneData('bank')} className="aspect-square bg-white/5 rounded-[2rem] border border-white/5 flex flex-col items-center justify-center gap-2 hover:bg-white/10 transition-all active:scale-95 group">
                          <div className="p-3 bg-red-500/20 rounded-2xl group-hover:bg-red-500/30 transition-colors">
                            <CreditCard className="text-red-500" size={24} />
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-tighter">Ngân hàng</span>
                        </button>
                        <button onClick={() => refreshPhoneData('location')} className="aspect-square bg-white/5 rounded-[2rem] border border-white/5 flex flex-col items-center justify-center gap-2 hover:bg-white/10 transition-all active:scale-95 group">
                          <div className="p-3 bg-rose-500/20 rounded-2xl group-hover:bg-rose-500/30 transition-colors">
                            <MapPin className="text-rose-500" size={24} />
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-tighter">Vị trí</span>
                        </button>
                        <button onClick={() => refreshPhoneData('contacts')} className="aspect-square bg-white/5 rounded-[2rem] border border-white/5 flex flex-col items-center justify-center gap-2 hover:bg-white/10 transition-all active:scale-95 group">
                          <div className="p-3 bg-pink-500/20 rounded-2xl group-hover:bg-pink-500/30 transition-colors">
                            <Heart className="text-pink-500" size={24} />
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-tighter">Danh bạ</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : phoneScreen === 'chat' ? (
                  <div className="flex flex-col h-full px-2">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10 mt-8 sm:mt-2">
                      <button onClick={() => setPhoneScreen('home')} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <ChevronLeft size={24} />
                      </button>
                      <div className="flex-1">
                        <p className="text-sm font-bold flex items-center gap-1">
                          Hội Đồng Dâm 🔞
                        </p>
                        <p className="text-[9px] text-emerald-500 font-medium">Phát, Khải, Phong • 3 thành viên</p>
                      </div>
                    </div>
                    <div className="flex-1 space-y-5 overflow-y-auto scrollbar-none pb-4 px-1">
                      {groupMessages.map((m, i) => (
                        <div key={i} className={`flex gap-2 ${m.sender === 'Phong' ? 'flex-row-reverse' : 'flex-row'}`}>
                          {m.sender !== 'Phong' && (
                            <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border border-white/10 shadow-sm">
                              <img src={m.avatar} alt={m.sender} className="w-full h-full object-cover" />
                            </div>
                          )}
                          <div className={`flex flex-col ${m.sender === 'Phong' ? 'items-end' : 'items-start'} max-w-[85%] sm:max-w-[75%]`}>
                            <div className="flex items-center gap-1.5 mb-1 px-1">
                              <span className={`text-[10px] font-bold uppercase tracking-tight ${m.color}`}>{m.sender}</span>
                              <span className="text-[8px] text-zinc-600 font-mono">{m.time}</span>
                            </div>
                            <div className={`px-3 py-2 rounded-2xl text-[12px] sm:text-[11px] leading-snug shadow-sm ${
                              m.sender === 'Phong' 
                                ? 'bg-emerald-600 text-white rounded-tr-none' 
                                : 'bg-white/10 text-zinc-200 rounded-tl-none border border-white/5'
                            }`}>
                              {m.content}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-auto pt-4 border-t border-white/10 mb-6">
                      <div className="bg-white/5 rounded-2xl px-4 py-3 text-[10px] text-zinc-500 italic text-center border border-white/5 backdrop-blur-md">
                        Bạn không có quyền gửi tin nhắn vào nhóm này
                      </div>
                    </div>
                  </div>
                ) : phoneScreen === 'photos' ? (
                  <div className="flex flex-col h-full px-2">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10 mt-8 sm:mt-2">
                      <button onClick={() => setPhoneScreen('home')} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <ChevronLeft size={24} />
                      </button>
                      <h2 className="text-sm font-bold">Ảnh</h2>
                    </div>
                    <div className="grid grid-cols-3 gap-2 overflow-y-auto scrollbar-none pb-10">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(i => (
                        <div key={i} className="aspect-square bg-white/5 rounded-lg overflow-hidden relative group">
                          <img 
                            src={`https://picsum.photos/seed/quynh${i}${phoneData.photosSeed}/200`} 
                            alt="Photo" 
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                          />
                          {(i + Math.floor(phoneData.photosSeed * 10)) % 3 === 0 && (
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <span className="text-[8px] text-white font-bold uppercase">Chụp lén</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="mt-auto p-4 bg-white/5 rounded-2xl mb-6 border border-white/5">
                      <p className="text-[10px] text-zinc-400 italic text-center">
                        "Toàn là ảnh của Quỳnh... Anh ta chụp lén mình từ bao giờ vậy?"
                      </p>
                    </div>
                  </div>
                ) : phoneScreen === 'search' ? (
                  <div className="flex flex-col h-full px-2">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10 mt-8 sm:mt-2">
                      <button onClick={() => setPhoneScreen('home')} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <ChevronLeft size={24} />
                      </button>
                      <h2 className="text-sm font-bold">Tìm kiếm</h2>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                        <p className="text-[8px] text-zinc-500 uppercase font-bold mb-2">Gần đây</p>
                        <div className="space-y-2">
                          {phoneData.searchHistory.map((s, i) => (
                            <div key={i} className="flex items-center gap-2 text-[10px] text-zinc-300 py-1 border-b border-white/5 last:border-0">
                              <Search size={10} className="text-zinc-500" />
                              <span>{s}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : phoneScreen === 'bank' ? (
                  <div className="flex flex-col h-full px-2">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10 mt-8 sm:mt-2">
                      <button onClick={() => setPhoneScreen('home')} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <ChevronLeft size={24} />
                      </button>
                      <h2 className="text-sm font-bold">Ngân hàng</h2>
                    </div>
                    <div className="bg-gradient-to-br from-emerald-600 to-teal-800 p-5 rounded-3xl shadow-xl mb-6">
                      <p className="text-[10px] text-white/60 uppercase font-bold mb-1">Số dư khả dụng</p>
                      <h3 className="text-xl font-bold text-white tracking-tight">{phoneData.bankBalance.toLocaleString()} VND</h3>
                      <p className="text-[8px] text-white/40 mt-4">**** **** **** 8888</p>
                    </div>
                    <div className="flex-1 overflow-y-auto scrollbar-none">
                      <p className="text-[10px] text-zinc-500 font-bold uppercase mb-3">Giao dịch gần nhất</p>
                      <div className="space-y-3">
                        {phoneData.transactions.map((t, i) => (
                          <div key={i} className="flex justify-between items-center p-3 bg-white/5 rounded-2xl border border-white/5">
                            <div>
                              <p className="text-[10px] font-bold">{t.name}</p>
                              <p className="text-[8px] text-zinc-500">{t.time}</p>
                            </div>
                            <p className={`text-[10px] font-bold ${t.amount < 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                              {t.amount > 0 ? '+' : ''}{t.amount.toLocaleString()}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : phoneScreen === 'location' ? (
                  <div className="flex flex-col h-full px-2">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10 mt-8 sm:mt-2">
                      <button onClick={() => setPhoneScreen('home')} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <ChevronLeft size={24} />
                      </button>
                      <h2 className="text-sm font-bold">Vị trí</h2>
                    </div>
                    <div className="flex-1 bg-zinc-800 rounded-3xl overflow-hidden relative mb-6 border border-white/10">
                      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/map/400/600')] bg-cover bg-center opacity-40" style={{ filter: `hue-rotate(${phoneData.photosSeed * 360}deg)` }}></div>
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <div className="relative">
                          <div className="w-8 h-8 bg-emerald-500 rounded-full animate-ping absolute inset-0 opacity-20"></div>
                          <div className="w-8 h-8 bg-emerald-500 rounded-full border-4 border-white shadow-xl flex items-center justify-center relative z-10">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md p-3 rounded-2xl border border-white/10">
                        <p className="text-[10px] font-bold text-white">Vị trí hiện tại</p>
                        <p className="text-[8px] text-zinc-300">{phoneData.location.name}</p>
                      </div>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                      <p className="text-[9px] text-zinc-500 font-bold uppercase mb-2">Lịch sử di chuyển</p>
                      <p className="text-[9px] text-zinc-300 italic">
                        {phoneData.location.time === 'Vừa xong' 
                          ? '"Anh ta thường xuyên lui tới khu chung cư của mình vào đêm muộn... Đang theo dõi mình sao?"'
                          : `"Anh ta đã ở ${phoneData.location.name} vào ${phoneData.location.time}..."`}
                      </p>
                    </div>
                  </div>
                ) : phoneScreen === 'contacts' ? (
                  <div className="flex flex-col h-full px-2">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10 mt-8 sm:mt-2">
                      <button onClick={() => setPhoneScreen('home')} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <ChevronLeft size={24} />
                      </button>
                      <h2 className="text-sm font-bold">Danh bạ</h2>
                    </div>
                    <div className="space-y-2 overflow-y-auto scrollbar-none pb-10">
                      {phoneData.contacts.map((c, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/5">
                          <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 font-bold">
                            {c.name[0]}
                          </div>
                          <div>
                            <p className="text-[11px] font-bold text-zinc-100">{c.name}</p>
                            <p className="text-[9px] text-zinc-500">{c.phone}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col h-full px-2">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10 mt-8 sm:mt-2">
                      <button onClick={() => setPhoneScreen('home')} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <ChevronLeft size={24} />
                      </button>
                      <div className="flex-1">
                        <p className="text-sm font-bold flex items-center gap-1">
                          Hội Đồng Dâm 🔞
                        </p>
                        <p className="text-[9px] text-emerald-500 font-medium">Phát, Khải, Phong • 3 thành viên</p>
                      </div>
                    </div>
                    <div className="flex-1 space-y-5 overflow-y-auto scrollbar-none pb-4 px-1">
                      {groupMessages.map((m, i) => (
                        <div key={i} className={`flex gap-2 ${m.sender === 'Phong' ? 'flex-row-reverse' : 'flex-row'}`}>
                          {m.sender !== 'Phong' && (
                            <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border border-white/10 shadow-sm">
                              <img src={m.avatar} alt={m.sender} className="w-full h-full object-cover" />
                            </div>
                          )}
                          <div className={`flex flex-col ${m.sender === 'Phong' ? 'items-end' : 'items-start'} max-w-[85%] sm:max-w-[75%]`}>
                            <div className="flex items-center gap-1.5 mb-1 px-1">
                              <span className={`text-[10px] font-bold uppercase tracking-tight ${m.color}`}>{m.sender}</span>
                              <span className="text-[8px] text-zinc-600 font-mono">{m.time}</span>
                            </div>
                            <div className={`px-3 py-2 rounded-2xl text-[12px] sm:text-[11px] leading-snug shadow-sm ${
                              m.sender === 'Phong' 
                                ? 'bg-emerald-600 text-white rounded-tr-none' 
                                : 'bg-white/10 text-zinc-200 rounded-tl-none border border-white/5'
                            }`}>
                              {m.content}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-auto pt-4 border-t border-white/10 mb-6">
                      <div className="bg-white/5 rounded-2xl px-4 py-3 text-[10px] text-zinc-500 italic text-center border border-white/5 backdrop-blur-md">
                        Bạn không có quyền gửi tin nhắn vào nhóm này
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Modal */}
      <AnimatePresence>
        {showProfile && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="relative w-full max-w-md bg-zinc-900 border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl">
              <div className="h-32 bg-gradient-to-r from-emerald-600 to-teal-700"></div>
              <button onClick={() => setShowProfile(false)} className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 rounded-full text-white"><X size={20} /></button>
              <div className="px-8 pb-8 -mt-16">
                <div className="w-32 h-32 rounded-full border-4 border-zinc-900 overflow-hidden shadow-2xl mb-4">
                  <img src="https://picsum.photos/seed/phong/400" alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <h2 className="text-2xl font-bold mb-1">Trần Minh Phong</h2>
                <p className="text-emerald-500 font-mono text-xs uppercase tracking-widest mb-6">Giáo sư Toán Cao Cấp • 33 Tuổi</p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-zinc-400">
                    <Briefcase size={18} className="text-emerald-500" />
                    <span className="text-sm">Đại học Bách Khoa TP.HCM</span>
                  </div>
                  <div className="flex items-center gap-4 text-zinc-400">
                    <Car size={18} className="text-emerald-500" />
                    <span className="text-sm">BMW 530i M Sport (51A-999.99)</span>
                  </div>
                  <div className="flex items-center gap-4 text-zinc-400">
                    <Heart size={18} className="text-emerald-500" />
                    <span className="text-sm">Độc thân (Đang để ý một người...)</span>
                  </div>
                  <div className="pt-4 border-t border-white/5">
                    <p className="text-xs text-zinc-500 leading-relaxed italic">
                      "Nghiêm khắc, cầu toàn và đúng giờ tuyệt đối. Đừng bao giờ lười biếng trước mặt tôi."
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Clear Chat Confirmation Modal */}
      <AnimatePresence>
        {showClearConfirm && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} 
              animate={{ scale: 1, y: 0 }} 
              exit={{ scale: 0.9, y: 20 }} 
              className="w-full max-w-xs bg-zinc-900 border border-white/10 rounded-3xl p-6 shadow-2xl text-center"
            >
              <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 size={32} className="text-red-500" />
              </div>
              <h3 className="text-lg font-bold mb-2">Xóa lịch sử?</h3>
              <p className="text-sm text-zinc-400 mb-6">
                Tất cả tin nhắn với Giáo sư Phong sẽ bị xóa vĩnh viễn. Bạn chắc chắn chứ?
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => setShowClearConfirm(false)}
                  className="py-3 px-4 bg-white/5 hover:bg-white/10 rounded-2xl text-sm font-medium transition-colors"
                >
                  Hủy
                </button>
                <button 
                  onClick={confirmClearChat}
                  className="py-3 px-4 bg-red-600 hover:bg-red-700 rounded-2xl text-sm font-medium transition-colors shadow-lg shadow-red-900/20"
                >
                  Xóa sạch
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Optimization Components ---

const parseContent = (content: string, showThoughts: boolean) => {
  const lines = content.split('\n');
  const processedLines: { text: string, isThought: boolean, type: 'meta' | 'chat' | 'normal' }[] = [];

  lines.forEach(line => {
    let type: 'meta' | 'chat' | 'normal' = 'normal';
    if (line.startsWith('🏠') || line.startsWith('⏰') || line.startsWith('🌡️')) type = 'meta';
    if (line.startsWith('📱')) type = 'chat';

    const thoughtMatch = line.match(/\(\((.*?)\)\)/);
    if (thoughtMatch) {
      const parts = line.split(/\(\(.*?\)\)/);
      if (parts[0].trim()) processedLines.push({ text: parts[0], isThought: false, type });
      processedLines.push({ text: thoughtMatch[1], isThought: true, type });
      if (parts[1] && parts[1].trim()) processedLines.push({ text: parts[1], isThought: false, type });
    } else {
      processedLines.push({ text: line, isThought: false, type });
    }
  });

  return processedLines;
};

const MessageItem = React.memo(({ msg, showThoughts, onToggleThoughts, onRegenerate }: { 
  msg: Message, 
  showThoughts: boolean, 
  onToggleThoughts: () => void,
  onRegenerate: () => void
}) => {
  const renderLine = (text: string, key: number) => {
    if (!text.includes('"')) {
      return (
        <p key={key} className={`${text.trim() === '' ? 'h-3' : ''} italic text-zinc-400 text-[14px]`}>
          {text}
        </p>
      );
    }

    // Split by quotes but keep them
    const parts = text.split(/(".*?")/g);
    return (
      <p key={key} className="italic text-zinc-400 text-[14px]">
        {parts.map((part, i) => {
          if (part.startsWith('"') && part.endsWith('"')) {
            return (
              <span key={i} className="font-sans font-bold text-white not-italic">
                {part}
              </span>
            );
          }
          return <span key={i}>{part}</span>;
        })}
      </p>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
    >
      <div className={`group relative max-w-[90%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
        {msg.role === 'model' ? (
          <div className="space-y-2">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-2xl">
              <div className="whitespace-pre-wrap leading-relaxed text-zinc-200 font-serif text-[15px]">
                {parseContent(msg.content, showThoughts).map((part, i) => {
                  if (part.type === 'meta') {
                    return (
                      <div key={i} className="flex items-center gap-2 text-[9px] font-mono text-emerald-400/60 mb-1 uppercase tracking-tighter">
                        {part.text}
                      </div>
                    );
                  }
                  if (part.type === 'chat') {
                    return (
                      <div key={i} className="my-3 bg-emerald-500/10 border-l-2 border-emerald-500 p-2.5 rounded-r-lg font-sans text-[12px] text-emerald-100/80 flex items-start gap-2">
                        <span>{part.text}</span>
                      </div>
                    );
                  }
                  
                  if (part.isThought) {
                    return showThoughts ? (
                      <span key={i} className="block my-2 p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl text-purple-300 text-[13px] italic font-sans">
                        💭 {part.text}
                      </span>
                    ) : null;
                  }

                  return renderLine(part.text, i);
                })}
              </div>
            </div>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity ml-2">
              <button 
                onClick={onToggleThoughts}
                className={`p-1.5 rounded-lg transition-colors flex items-center gap-1 text-[10px] uppercase font-bold ${showThoughts ? 'bg-purple-500/20 text-purple-400' : 'bg-white/5 text-zinc-500 hover:text-purple-400'}`}
                title="Xem suy nghĩ"
              >
                {showThoughts ? <EyeOff size={14} /> : <Eye size={14} />}
                {showThoughts ? 'Ẩn suy nghĩ' : 'Xem suy nghĩ'}
              </button>
              <button 
                onClick={onRegenerate}
                className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-zinc-500 hover:text-emerald-400 transition-colors"
                title="Thử lại"
              >
                <RotateCcw size={14} />
              </button>
              <button className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-zinc-500 hover:text-emerald-400 transition-colors">
                <Edit2 size={14} />
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-emerald-600/80 backdrop-blur-md text-white rounded-2xl px-5 py-3 shadow-xl border border-white/10">
            <p className="text-[14px] leading-relaxed">{msg.content}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
});

const ChatInput = React.memo(({ onSend, isLoading }: { onSend: (text: string) => void, isLoading: boolean }) => {
  const [input, setInput] = useState('');

  const handleAction = () => {
    if (isLoading) return;
    
    if (input.trim()) {
      onSend(input);
      setInput('');
    } else {
      onSend('Tiếp tục');
    }
  };

  const isInputEmpty = !input.trim();

  return (
    <footer className="absolute bottom-0 left-0 right-0 z-20 p-4 bg-gradient-to-t from-black via-black/80 to-transparent">
      <div className="max-w-2xl mx-auto flex items-end gap-2">
        <div className="flex-1 relative bg-white/10 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden focus-within:border-emerald-500/50 transition-all">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleAction();
              }
            }}
            placeholder="Gửi tin nhắn hoặc ấn Gửi để tiếp tục..."
            className="w-full bg-transparent px-5 py-4 focus:outline-none resize-none min-h-[56px] max-h-[150px] text-[14px] text-zinc-100 placeholder:text-zinc-500"
            rows={1}
          />
        </div>
        
        <div className="flex flex-col mb-1">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAction}
            disabled={isLoading}
            className={`p-3 rounded-2xl transition-all shadow-lg flex items-center justify-center ${
              isInputEmpty 
                ? 'bg-white/5 text-zinc-400 hover:bg-emerald-500/20 hover:text-emerald-400 border border-white/10' 
                : 'bg-emerald-500 text-white hover:bg-emerald-400'
            }`}
            title={isInputEmpty ? "Tiếp tục câu chuyện" : "Gửi tin nhắn"}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={isInputEmpty ? 'continue' : 'send'}
                initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                transition={{ duration: 0.2 }}
              >
                {isInputEmpty ? <RotateCcw size={20} /> : <Send size={20} />}
              </motion.div>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </footer>
  );
});
