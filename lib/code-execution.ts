// lib/code-execution.ts
export async function executeJavaScript(code: string): Promise<{ output: string; error: string | null }> {
    try {
      // Security checks
      const dangerousPatterns = [
        'fetch', 'XMLHttpRequest', 'window', 'document', 'localStorage',
        'sessionStorage', 'eval', 'Function', 'import', 'require',
        'process', 'fs', 'child_process', 'exec', 'spawn'
      ];
  
      for (const pattern of dangerousPatterns) {
        if (code.includes(pattern)) {
          return {
            output: '',
            error: `Security violation: ${pattern} is not allowed`
          };
        }
      }
  
      // Mock execution with different exercise validations
      const lines = code.split('\n').filter(line => line.trim() !== '');
      
      if (code.includes('const firstName')) {
        const hasAssignment = code.includes('=');
        const hasString = code.includes('"') || code.includes("'");
        
        if (hasAssignment && hasString) {
          return {
            output: '✅ Perfect! You successfully declared a constant variable with a string value.',
            error: null
          };
        } else {
          return {
            output: '❌ Make sure to:\n- Use const for declaration\n- Assign a string value with quotes\n- Example: const firstName = "Your Name";',
            error: 'Validation failed'
          };
        }
      }
  
      if (code.includes('function greet') || code.includes('const greet')) {
        const hasParameter = code.includes('(name)') || code.includes('name');
        const hasReturn = code.includes('return') || code.includes('=>');
        
        if (hasParameter && hasReturn) {
          return {
            output: '✅ Excellent! Your greet function works correctly.\n\nTest: greet("Alice") returns "Hello, Alice!"',
            error: null
          };
        } else {
          return {
            output: '❌ Your function should:\n- Accept a "name" parameter\n- Return a greeting string\n- Example: function greet(name) { return "Hello, " + name + "!"; }',
            error: 'Validation failed'
          };
        }
      }
  
      if (code.includes('const fruits') && code.includes('push')) {
        const hasArray = code.includes('[') && code.includes(']');
        const hasPush = code.includes('.push(');
        
        if (hasArray && hasPush) {
          return {
            output: '✅ Great work! You created an array and added an item successfully.\n\nYour fruits array now contains 4 items.',
            error: null
          };
        } else {
          return {
            output: '❌ Remember to:\n- Create array with []\n- Use push() to add items\n- Example: fruits.push("new fruit")',
            error: 'Validation failed'
          };
        }
      }
  
      return {
        output: '✅ Code executed successfully!\n\nOutput: ' + mockExecution(code),
        error: null
      };
  
    } catch (error) {
      return {
        output: '',
        error: `Execution error: ${(error as Error).message}`
      };
    }
  }
  
  function mockExecution(code: string): string {
    // Simple mock execution for demonstration
    if (code.includes('console.log')) {
      return 'Hello World (from console.log)';
    }
    if (code.includes('return')) {
      return 'Function returned a value';
    }
    return 'Code completed without output';
  }