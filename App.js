import CommentApp from "./CommentApp";
import MessengerApp from "./MessengerApp";
export default function App() {
  return (
    <div>
    <CommentApp/>
    <MessengerApp/>
    </div>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
