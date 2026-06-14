export default function StatCard({ title, value, change , icon }) {
    return (
      <div
        className="
 bg-white
 rounded-3xl
 p-5
 shadow-sm
 
 hover:shadow-2xl
 transition-all
 "
      >
        <div className="flex justify-between">
          {" "}
             <div className="
w-14
h-14
rounded-full
bg-violet-100
flex
items-center
justify-center
text-xl
">
 {icon}
</div>
          </div>
          <h3 className="text-gray-500 text-sm">{title}</h3>
          <h2 className="text-5xl font-bold mt-3">{value}</h2>{" "}
          <p className="text-green-500 mt-3">{change}</p>
          <div>
            <div className="flex items-end">
              <svg width="100" height="60" viewBox="0 0 100 60">
                <path
                  d="M5 50
      L20 45
      L35 35
      L50 40
      L65 20
      L80 30
      L95 15"
                  fill="none"
                  stroke=" red"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>
      
    );
}
