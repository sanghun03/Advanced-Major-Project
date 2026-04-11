package expense.controller;

import expense.entity.Expense;
import expense.service.ExpenseService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/expenses")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ExpenseController {

    private final ExpenseService expenseService;

    @GetMapping
    public List<Expense> getAll() {
        return expenseService.getAll();
    }

    @PostMapping
    public Expense create(@RequestBody ExpenseRequest request) {
        return expenseService.save(request.description(), request.amount());
    }

    public record ExpenseRequest(String description, Integer amount) {}
}